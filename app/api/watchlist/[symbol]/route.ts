import { NextResponse } from 'next/server';
import { removeWatchlistRow } from '@/lib/supabase';

export async function DELETE(
  _request: Request,
  { params }: { params: { symbol: string } },
) {
  try {
    const { symbol } = params;
    await removeWatchlistRow(symbol);
    return NextResponse.json({ ok: true });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : 'Failed to remove watchlist item' }, { status: 500 });
  }
}
