# AGENTS.md

Guestbook: a Vite + React frontend (`web/`), an Express + Prisma API (`api/`), and Postgres.
Read this before making changes. Keep it short — if a line stops being true, fix or delete it.

## Commands
- Install:    `npm install`            (run in both `web/` and `api/`)
- Dev (web):  `cd web && npm run dev`  (http://localhost:5173)
- Dev (api):  `cd api && npm run dev`  (http://localhost:3001)
- Build:      `npm run build`          (in each package)
- Test:       `cd api && npm test`     (validation unit tests)
- Typecheck:  `npm run typecheck`      (in each package)

After any change, run the relevant package's `typecheck` and `test` before declaring the task done.

## Conventions
- TypeScript everywhere. Don't use `any`.
- The frontend talks to the API only through `web/src/api.ts`. Don't call `fetch()` anywhere else.
- Validate every API request body with the Zod schemas in `api/src/validation.ts` before it touches the DB.
- Database access goes through Prisma (`api/src/db.ts`) — never write raw SQL.

## Gotchas
- `VITE_API_URL` is baked into the frontend at build time. Changing it requires a rebuild.
- The API's `npm run build` runs `prisma generate` first — generated client code isn't committed.
- Free-tier hosts sleep when idle, so the first API request after a pause can be slow.

## Boundaries
- Never commit secrets. Real values live in the platform's environment variables, not in git.
- Don't add new dependencies without asking first.

<!--
Deliberately NOT in this file: formatting rules (the linter/formatter enforce them) and "add types"
(the type-checker enforces it). If a tool already enforces a rule, the tool is the constraint —
restating it here only bloats the agent's context.
-->
