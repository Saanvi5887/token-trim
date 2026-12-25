import { describe,it,expect } from 'vitest'; import { calculateReport,monthlyCost,optimizeLine,rankOptions } from '@/lib/cost-engine'; import type { WorkloadLine } from '@/lib/cost-engine/types'; import { modelById } from '@/lib/cost-engine/catalog';
const line:WorkloadLine={id:'a',provider:'OpenAI',modelId:'openai-gpt-4o',monthlyRequests:100000,avgInputTokens:1000,avgOutputTokens:300,taskType:'chat',quality:'good enough is fine',repeatedPrefixShare:.5,batchableShare:.5};
describe('cost engine',()=>{
it('calculates list-price baseline',()=>expect(monthlyCost(line,modelById(line.modelId)!)).toBeCloseTo(550));
it('recommends only models meeting quality and task gates',()=>{const out=rankOptions(line);expect(out).toHaveLength(3);expect(out.every(x=>x.model.tier>=2&&x.model.tasks.includes('chat'))).toBe(true)});
it('orders top options by monthly cost',()=>{const x=rankOptions(line).map(o=>o.monthlyCost);expect(x).toEqual([...x].sort((a,b)=>a-b))});
it('does not route frontier agentic traffic',()=>{const r=optimizeLine({...line,taskType:'agentic/multi-step',quality:'must stay frontier'});expect(r.levers.routing).toBe(0)});
it('prevents double-counting across sequential levers',()=>{const r=optimizeLine(line);const sum=Object.values(r.levers).reduce((a,b)=>a+b,0);expect(sum).toBeCloseTo(r.baseline-r.optimized,1);expect(r.optimized).toBeGreaterThanOrEqual(0)});
it('applies cache only when the final model has cheaper cached input',()=>{const a=optimizeLine({...line,repeatedPrefixShare:0});const b=optimizeLine({...line,quality:'must stay frontier'});expect(a.levers.promptCaching).toBe(0);expect(b.levers.promptCaching).toBeGreaterThan(0)});
it('aggregates report and annualizes exactly twelve months',()=>{const r=calculateReport([line,{...line,id:'b'}]);expect(r.baseline).toBe(1100);expect(r.annualSavings).toBeCloseTo(r.monthlySavings*12,1)});
});
