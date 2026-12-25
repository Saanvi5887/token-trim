import { sql } from 'drizzle-orm'; import { db } from '@/db'; import { rateLimits } from '@/db/schema';
export type RateStore={increment:(key:string,windowStart:Date)=>Promise<number>};
export const pgRateStore:RateStore={async increment(key,windowStart){const rows=await db().insert(rateLimits).values({key,windowStart,count:1}).onConflictDoUpdate({target:[rateLimits.key,rateLimits.windowStart],set:{count:sql`${rateLimits.count}+1`}}).returning({count:rateLimits.count});return rows[0]?.count??1}};
export async function allowRate(store:RateStore,key:string,limit:number,windowMs:number,now=new Date()){const start=new Date(Math.floor(now.getTime()/windowMs)*windowMs);return(await store.increment(key,start))<=limit}
