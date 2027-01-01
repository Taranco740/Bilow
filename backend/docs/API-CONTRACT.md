# Bilow API Contract — Initial

Base path: `/v1`

This document records the first API domain contracts. Database-backed handlers will be implemented after the Supabase project and schema are established.

## Library

Planned endpoints:

| Method | Endpoint | Access | Purpose |
| --- | --- | --- | --- |
| GET | `/v1/books` | Public | Browse published books |
| GET | `/v1/books/:slug` | Public | Book details |
| GET | `/v1/books/:bookId/chapters` | Entitled user | Read chapter list/content |

Book list filters: `language` (`en` or `so`), `category`, `search`, `page`, `pageSize`.

## Blueprint

Planned endpoints:

| Method | Endpoint | Access | Purpose |
| --- | --- | --- | --- |
| GET | `/v1/blueprints` | Public | Browse published learning guides |
| GET | `/v1/blueprints/:slug` | Public | Blueprint details |
| GET | `/v1/blueprints/:blueprintId/lessons` | Public | Structured lessons |

Blueprints can optionally link to a complete book using `linkedBookId`.

## Reader account

Planned authenticated endpoints:

- `GET /v1/me/reading-progress`
- `PUT /v1/me/reading-progress/:bookId`
- `GET /v1/me/bookmarks`
- `POST /v1/me/bookmarks`
- `DELETE /v1/me/bookmarks/:bookmarkId`

Reading progress and bookmarks belong to the authenticated account and will be protected by Supabase Row Level Security.

## Response conventions

- JSON responses use camelCase fields.
- List endpoints return `items` and a `pagination` object.
- Errors use `error.code`, `error.message`, and `error.requestId`.
- User-facing content supports Somali (`so`) and English (`en`).
- Do not expose unpublished content or licensed full-book content to users without the required access.

## Implementation status

These are contracts and validation schemas, not live database-backed endpoints yet. Supabase tables, authentication and storage are the next stage.