# Bilow backend

TypeScript + Hono API for Bilow Library and Bilow Blueprint.

## Local setup

1. Install Node.js 20 or later.
2. Run `npm install`.
3. Copy `.env.example` to `.env`.
4. Fill in the Supabase values from **Supabase Dashboard → Project Settings → API**:
   - `SUPABASE_URL`: Project URL
   - `SUPABASE_PUBLISHABLE_KEY`: publishable key (safe for server configuration; do not confuse with secret key)
   - `SUPABASE_SECRET_KEY`: secret key used only by this backend
5. Run `npm run dev`.

Never commit `.env`, publish `SUPABASE_SECRET_KEY`, or put it in a browser/mobile application.

## Supabase clients

- `getSupabaseAdmin()` is privileged and server-only.
- `getSupabaseForUser(accessToken)` forwards a user's access token so database Row Level Security policies apply.
- Do not use the admin client for ordinary user-owned reads and writes.

## Checks

- `GET /health`: API liveness.
- `GET /health/supabase`: database connectivity/readiness check (returns 503 until credentials are configured).

## Scripts

- `npm run dev`
- `npm run typecheck`
- `npm run build`
