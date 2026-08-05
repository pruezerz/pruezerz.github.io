import { NextResponse } from 'next/server';
import { addWatchlistRow, fetchWatchlist } from '@/lib/supabase';

export async function GET() {
  try {
    const watchlist = await fetchWatchlist();
    return NextResponse.json({ watchlist });
  } catch (error) {
    return NextResponse.json(
      {
        watchlist: [],
        error: error instanceof Error ? error.message : 'Failed to load watchlist',
      },
      { status: 200 },
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { symbol?: string; name?: string; exchange?: string };

    if (!body.symbol || !body.name || !body.exchange) {
      return NextResponse.json({ error: 'symbol, name, and exchange are required' }, { status: 400 });
    }

    await addWatchlistRow({ symbol: body.symbol, name: body.name, exchange: body.exchange });
    const watchlist = await fetchWatchlist();

    return NextResponse.json({ watchlist }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : 'Failed to add watchlist item' }, { status: 500 });
  }
}
