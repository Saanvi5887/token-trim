import { sql } from 'drizzle-orm'; import { db } from '@/db';
export const DAILY_CAP_USD=Math.min(5,Number(process.env.INTAKE_DAILY_CAP_USD||5));
export type SpendStore={reserve:(day:string,amount:number,cap:number)=>Promise<boolean>};
export const pgSpendStore:SpendStore={async reserve(day,amount,cap){const r=await db().execute(sql`INSERT INTO llm_spend_daily(day,spend_usd,calls,updated_at) VALUES(${day},${amount},1,now()) ON CONFLICT(day) DO UPDATE SET spend_usd=llm_spend_daily.spend_usd+${amount},calls=llm_spend_daily.calls+1,updated_at=now() WHERE llm_spend_daily.spend_usd+${amount}<=${cap} RETURNING day`);return Boolean(r.rows?.length)}};
export async function reserveSpend(store:SpendStore,estimatedUsd:number,now=new Date()){if(estimatedUsd<=0||estimatedUsd>DAILY_CAP_USD)return false;return store.reserve(now.toISOString().slice(0,10),estimatedUsd,DAILY_CAP_USD)}
