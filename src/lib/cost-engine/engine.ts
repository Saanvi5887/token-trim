import { MODELS,modelById } from './catalog';
import type { Model,Quality,WorkloadLine,LineResult,ReportResult } from './types';
const money=(n:number)=>Math.max(0,Math.round(n*100)/100);
export function monthlyCost(line:WorkloadLine,model:Model){return line.monthlyRequests*((line.avgInputTokens/1e6)*model.inputPerM+(line.avgOutputTokens/1e6)*model.outputPerM)}
export function minTier(q:Quality):1|2|3{return q==='must stay frontier'?3:q==='good enough is fine'?2:1}
export function eligibleModels(line:WorkloadLine){return MODELS.filter(m=>m.tier>=minTier(line.quality)&&m.tasks.includes(line.taskType)).sort((a,b)=>monthlyCost(line,a)-monthlyCost(line,b));}
export function rankOptions(line:WorkloadLine){return eligibleModels(line).slice(0,3).map(model=>({model,monthlyCost:money(monthlyCost(line,model))}));}
export function optimizeLine(line:WorkloadLine):LineResult{
 const current=modelById(line.modelId); if(!current) throw new Error(`Unknown model: ${line.modelId}`);
 const baseline=monthlyCost(line,current); const options=rankOptions(line); const recommended=options[0]?.model??current;
 let spend=baseline; const levers={routing:0,modelDowngrade:0,promptCaching:0,batchPricing:0,committedCapacity:0};
 // Route 20% of simple, non-frontier traffic to the cheapest eligible model; the balance continues to the downgrade step.
 const routeShare=line.quality==='must stay frontier'||line.taskType==='agentic/multi-step'?0:.2;
 const routedModel=eligibleModels(line)[0]??current;
 const routedCost=monthlyCost(line,routedModel)*routeShare+baseline*(1-routeShare); levers.routing=spend-routedCost; spend=routedCost;
 // Replace the retained share only. Routed traffic is not charged again.
 const downgradedCost=monthlyCost(line,routedModel)*routeShare+monthlyCost(line,recommended)*(1-routeShare); levers.modelDowngrade=spend-downgradedCost; spend=downgradedCost;
 // Cache only repeated input on the final models, never the original/replaced model.
 const cacheSaving=(m:Model,share:number)=>line.monthlyRequests*(line.avgInputTokens/1e6)*line.repeatedPrefixShare*Math.max(0,m.inputPerM-(m.cachedInputPerM??m.inputPerM))*share;
 levers.promptCaching=cacheSaving(routedModel,routeShare)+cacheSaving(recommended,1-routeShare); spend-=levers.promptCaching;
 // Batch discount applies to the remaining post-cache spend and only the declared asynchronous share.
 const weightedBatch=routeShare*routedModel.batchDiscount+(1-routeShare)*recommended.batchDiscount;
 levers.batchPricing=spend*line.batchableShare*weightedBatch; spend-=levers.batchPricing;
 // Meterline committed capacity: flat 20% on all remaining modeled spend.
 levers.committedCapacity=spend*.2; spend-=levers.committedCapacity;
 Object.keys(levers).forEach(k=>{levers[k as keyof typeof levers]=money(levers[k as keyof typeof levers])});
 return {lineId:line.id,baseline:money(baseline),optimized:money(spend),recommended,reason:`${recommended.name} meets the ${line.quality} tier for ${line.taskType} at the lowest modeled cost.`,levers,options};
}
export function calculateReport(lines:WorkloadLine[]):ReportResult{const results=lines.map(optimizeLine);const baseline=money(results.reduce((s,l)=>s+l.baseline,0));const optimized=money(results.reduce((s,l)=>s+l.optimized,0));return{baseline,optimized,monthlySavings:money(baseline-optimized),annualSavings:money((baseline-optimized)*12),lines:results,assumptions:['20% routing applies only to non-frontier, non-agentic traffic.','Quality tiers are judgment-based gates and should be verified with task-specific evals.','Caching and batch savings use declared eligible shares; discounts are applied sequentially.','Committed capacity is a clearly labeled Meterline flat 20% discount on remaining list spend.']}}
