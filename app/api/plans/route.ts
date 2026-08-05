import { NextResponse } from 'next/server';
import { loadMarketPlans, summarizePlans } from '@/lib/market';

export async function GET() {
  const plans = await loadMarketPlans();
  const summary = summarizePlans(plans);

  return NextResponse.json({ plans, summary });
}
