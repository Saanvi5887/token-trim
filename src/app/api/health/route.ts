import { NextResponse } from 'next/server'; export function GET(){return NextResponse.json({ok:true,service:'tokentrim',time:new Date().toISOString()})}
