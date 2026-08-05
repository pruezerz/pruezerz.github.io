const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

function ensureSupabaseConfig() {
  if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) {
    throw new Error('Supabase environment variables are not configured.');
  }
}

function supabaseHeaders() {
  ensureSupabaseConfig();
  return {
    apikey: SUPABASE_SERVICE_ROLE_KEY as string,
    Authorization: `Bearer ${SUPABASE_SERVICE_ROLE_KEY}`,
    'Content-Type': 'application/json',
    Prefer: 'return=representation',
  };
}

export type WatchlistRow = {
  symbol: string;
  name: string;
  exchange: string;
  created_at?: string;
};

export async function fetchWatchlist() {
  ensureSupabaseConfig();

  const response = await fetch(`${SUPABASE_URL}/rest/v1/watchlists?select=symbol,name,exchange,created_at&order=created_at.desc`, {
    headers: supabaseHeaders(),
    cache: 'no-store',
  });

  if (!response.ok) {
    throw new Error('Failed to load watchlist');
  }

  return (await response.json()) as WatchlistRow[];
}

export async function addWatchlistRow(row: WatchlistRow) {
  ensureSupabaseConfig();

  const response = await fetch(`${SUPABASE_URL}/rest/v1/watchlists`, {
    method: 'POST',
    headers: supabaseHeaders(),
    body: JSON.stringify(row),
  });

  if (!response.ok) {
    throw new Error('Failed to add watchlist item');
  }

  return response.json() as Promise<WatchlistRow[]>;
}

export async function removeWatchlistRow(symbol: string) {
  ensureSupabaseConfig();

  const response = await fetch(`${SUPABASE_URL}/rest/v1/watchlists?symbol=eq.${encodeURIComponent(symbol)}`, {
    method: 'DELETE',
    headers: supabaseHeaders(),
  });

  if (!response.ok) {
    throw new Error('Failed to remove watchlist item');
  }
}
