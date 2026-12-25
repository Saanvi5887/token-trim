export const taskTypes=['chat','classification/extraction','summarisation','code generation','RAG/Q&A','agentic/multi-step'] as const;
export const qualities=['must stay frontier','good enough is fine','cheapest that works'] as const;
export type TaskType=typeof taskTypes[number]; export type Quality=typeof qualities[number];
export type Model={id:string;provider:string;name:string;tier:1|2|3;inputPerM:number;outputPerM:number;cachedInputPerM?:number;batchDiscount:number;tradeoff:string;tasks:TaskType[]};
export type WorkloadLine={id:string;provider:string;modelId:string;monthlyRequests:number;avgInputTokens:number;avgOutputTokens:number;taskType:TaskType;quality:Quality;repeatedPrefixShare:number;batchableShare:number};
export type LeverContributions={routing:number;modelDowngrade:number;promptCaching:number;batchPricing:number;committedCapacity:number};
export type LineResult={lineId:string;baseline:number;optimized:number;recommended:Model;reason:string;levers:LeverContributions;options:Array<{model:Model;monthlyCost:number}>};
export type ReportResult={baseline:number;optimized:number;monthlySavings:number;annualSavings:number;lines:LineResult[];assumptions:string[]};
