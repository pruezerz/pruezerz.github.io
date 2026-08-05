create table if not exists public.watchlists (
  symbol text primary key,
  name text not null,
  exchange text not null default 'SET',
  created_at timestamptz not null default now()
);

alter table public.watchlists enable row level security;

create policy "Service role can manage watchlists"
  on public.watchlists
  for all
  using (true)
  with check (true);
