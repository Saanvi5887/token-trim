import { beforeEach,describe,it,expect,vi } from 'vitest'; import { intakeOutputSchema } from '@/lib/llm/schemas'; import { parseIntake } from '@/lib/llm/parser';
const valid={lines:[{id:'1',provider:'OpenAI',modelId:'openai-gpt-4o-mini',monthlyRequests:1,avgInputTokens:1,avgOutputTokens:1,taskType:'chat',quality:'good enough is fine',repeatedPrefixShare:0,batchableShare:0}],inferredFields:[]};
describe('LLM intake',()=>{beforeEach(()=>{process.env.LLM_API_KEY='test'});
it('validates strict structured output',()=>expect(intakeOutputSchema.safeParse(valid).success).toBe(true));
it('rejects unknown models and invalid shares',()=>expect(intakeOutputSchema.safeParse({...valid,lines:[{...valid.lines[0],modelId:'fake',batchableShare:2}]}).success).toBe(false));
it('returns invalid_output fallback for malformed JSON',async()=>{const fetcher=vi.fn().mockResolvedValue(new Response(JSON.stringify({choices:[{message:{content:'nope'}}]}),{status:200}));expect(await parseIntake('x',{fetcher})).toEqual({status:'fallback',reason:'invalid_output'})});
it('returns provider fallback instead of throwing',async()=>{const fetcher=vi.fn().mockResolvedValue(new Response('',{status:500}));expect(await parseIntake('x',{fetcher})).toEqual({status:'fallback',reason:'provider_error'})});
});
