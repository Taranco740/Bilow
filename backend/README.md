# Bilow Backend

The API foundation for **Bilow** — a reading and learning platform with two experiences:

- **Bilow Library:** complete books, chapters, reading progress, bookmarks and highlights.
- **Bilow Blueprint:** concise learning guides, key ideas, exercises and quizzes connected to books.

## Stack

- Node.js 20+
- TypeScript
- Hono
- Zod for environment validation

Supabase integration is intentionally not enabled yet. The next project stage is to create the Supabase database, apply the schema and connect authentication, storage and data access.

## Local development

1. Copy `.env.example` to `.env`.
2. Install dependencies: `npm install`
3. Start the API: `npm run dev`

The API defaults to `http://localhost:4000`.

## Current endpoints

| Method | Path | Purpose |
| --- | --- | --- |
| GET | `/` | Service information |
| GET | `/health` | Liveness check |
| GET | `/health/ready` | Readiness status |
| GET | `/v1/` | API version and enabled modules |

The readiness response reports the database as `not_configured` until the Supabase stage is complete. It does not pretend the database is connected.

## Environment

See `.env.example`. Never commit real credentials. In particular, never expose a Supabase service-role key to a browser or mobile client.

## Product and API principles

- Somali and English are the initial content languages.
- Full books must be licensed or otherwise authorized.
- Blueprint learning material should be original or appropriately attributed.
- User reading progress and saved items will sync across devices after authentication and database integration.
- API errors include a request ID to help diagnose issues.
