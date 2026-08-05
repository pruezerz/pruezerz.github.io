# Active Data / Trading Plan

Next.js + Tailwind CSS trading dashboard with live quote fetching, filterable watchlist UI, and Supabase-backed watchlist persistence.

## Run locally

1. Install dependencies: `npm install`
2. Copy `.env.example` to `.env.local` and fill in your Supabase credentials
3. Create the `watchlists` table from `schema.sql`
4. Start dev server: `npm run dev`
5. Open `http://localhost:3000`

## Features

- Live market plan endpoint at `/api/plans` with Yahoo Finance quote fallback to seeded plans.
- Watchlist endpoint at `/api/watchlist` backed by Supabase REST.
- Mobile card layout below `md` and desktop table layout at `md` and above.
- Search, status filters, and empty states are all handled client-side.

## Deployment

- Set `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` in Vercel.
- Deploy the repo as a Next.js app; `vercel.json` is already configured.
- Use `schema.sql` to initialize the `watchlists` table before enabling the watchlist UI in production.

## Notes

- If Yahoo Finance blocks a quote request, the app falls back to the seeded plan values so the dashboard still renders.
- Build validation could not be run in this terminal because Node.js/npm are not on PATH here.
