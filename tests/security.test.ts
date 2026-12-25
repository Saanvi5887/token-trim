import { describe,it,expect } from 'vitest'; import { allowRate,type RateStore } from '@/lib/security/rate-limit'; import { reserveSpend,type SpendStore } from '@/lib/llm/cap'; import { publicReport,assertTextLength } from '@/lib/security/guards';
describe('security limits',()=>{
it('blocks after the per-window rate limit',async()=>{let n=0;const s:RateStore={increment:async()=>++n};expect(await allowRate(s,'k',2,1000)).toBe(true);expect(await allowRate(s,'k',2,1000)).toBe(true);expect(await allowRate(s,'k',2,1000)).toBe(false)});
it('uses a spend store circuit breaker',async()=>{let spent=4.99;const s:SpendStore={reserve:async(_d,a,cap)=>spent+a<=cap?(spent+=a,true):false};expect(await reserveSpend(s,.02)).toBe(false)});
it('strips PII from public reports',()=>expect(publicReport({email:'a@b.com',company:'X',slug:'safe'})).toEqual({slug:'safe'}));
it('enforces input length',()=>{expect(()=>assertTextLength('12345',4)).toThrow();expect(assertTextLength(' ok ',4)).toBe('ok')});
});
