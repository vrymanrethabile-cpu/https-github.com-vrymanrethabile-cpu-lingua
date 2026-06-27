# Lingua — Learn Any Language in 3 Months

A structured language learning app with a full 3-month curriculum, spaced-repetition vocab review, grammar exercises, and daily streak tracking.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 8080)
- `pnpm --filter @workspace/lingua run dev` — run the frontend (port 21587)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React + Vite + Tailwind CSS + shadcn/ui, DM Sans + Fraunces fonts
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle)

## Where things live

- `lib/api-spec/openapi.yaml` — OpenAPI spec (source of truth)
- `lib/db/src/schema/` — Drizzle table definitions (languages, modules, lessons, vocab, exercises, progress)
- `artifacts/api-server/src/routes/` — Express route handlers (languages, curriculum, vocab, exercises, progress)
- `artifacts/lingua/src/` — React frontend
- `lib/api-client-react/src/generated/` — generated React Query hooks (do not edit)
- `lib/api-zod/src/generated/` — generated Zod schemas (do not edit)

## Architecture decisions

- Single user (no auth) — progress stored in a single `user_progress` row; `getOrCreateProgress()` helper ensures it exists
- Spaced repetition uses a simple level-based interval system (Again=0d, Hard=1-30d, Good=3-60d, Easy=7-120d based on level)
- Module/lesson unlocking is computed at query time (not stored), based on completedLessons table
- All vocab cards belong to a language AND a lesson; due-for-review is determined by `next_review_at <= now()`
- Daily activity is tracked in `daily_activity` table keyed by YYYY-MM-DD string

## Product

- Language selection from 10 languages (Spanish, French, Japanese, Mandarin, German, Italian, Portuguese, Korean, Arabic, Russian)
- 3-month curriculum with 12 modules and 60 lessons (fully seeded for Spanish)
- Vocab flashcards with flip animation and spaced repetition review (Again/Hard/Good/Easy)
- Exercise types: multiple choice, fill-in-the-blank, translation, true/false
- Dashboard: streak, XP, weekly activity, module progress, vocab due count
- Lesson player: intro → vocab cards → exercises → XP completion

## User preferences

_Populate as you build — explicit user instructions worth remembering across sessions._

## Gotchas

- After any OpenAPI spec change, run codegen before touching routes or frontend
- `pnpm --filter @workspace/db run push` must be run after schema changes
- The Google Fonts `@import url()` must be the very first line in `index.css` (before Tailwind imports)
- Progress routes use a single-user model — no user ID in any endpoint

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
