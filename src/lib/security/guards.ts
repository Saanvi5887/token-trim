import { createHash,randomBytes } from 'node:crypto';
export function clientIp(headers:Headers){return (headers.get('x-forwarded-for')?.split(',')[0]||headers.get('x-real-ip')||'unknown').trim()}
export function hashIp(ip:string){return createHash('sha256').update(`${process.env.IP_HASH_SALT||'development-only'}:${ip}`).digest('hex')}
export function assertTextLength(value:unknown,max:number){if(typeof value!=='string'||!value.trim()||value.length>max)throw new Error('invalid_length');return value.trim()}
export function newSlug(){return randomBytes(9).toString('base64url')}
export function publicReport<T extends {email?:unknown;company?:unknown}>(value:T):Omit<T,'email'|'company'>{const safe={...value};delete safe.email;delete safe.company;return safe}
