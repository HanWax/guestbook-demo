# Guestbook

A tiny but complete full-stack web app: type a message, it's saved, and everyone sees it. Built as a
teaching demo — small enough to read in one sitting, real enough to deploy.

```
Browser (React)  ──HTTP──►  API (Express + Zod)  ──Prisma──►  Postgres
```

- **`web/`** — a Vite + React + TypeScript frontend. Builds to static files; talks to the API only
  through `web/src/api.ts`.
- **`api/`** — an Express + TypeScript API with Zod validation and Prisma for database access.
- **`api/prisma/`** — the database schema (one `Message` table).
- **`render.yaml`** — the whole stack described as code for one-click deployment.

## Quickstart (local)

You need **Node 18+** and a **Postgres** database (a free [Neon](https://neon.tech) or
[Supabase](https://supabase.com) database works great).

**1. API**
```bash
cd api
cp .env.example .env          # paste your DATABASE_URL into .env
npm install
npx prisma migrate dev --name init   # create the Message table
npm run dev                   # http://localhost:3001
```

**2. Frontend** (second terminal)
```bash
cd web
npm install
npm run dev                   # http://localhost:5173
```

Post a message, then refresh — it persists. Stop the API and reload — the page reports it can't reach the
API. That round trip (browser → server → database) is the whole point.

## The API

| Method | Route            | Does            |
|--------|------------------|-----------------|
| `GET`  | `/api/messages`  | list messages   |
| `POST` | `/api/messages`  | create a message (validated with Zod) |
| `GET`  | `/health`        | health check    |

## Scripts

**web:** `dev` · `build` · `preview` · `typecheck`
**api:** `dev` · `build` · `start` · `test` · `typecheck` · `migrate:dev` · `migrate:deploy`

## Deploy

Two common shapes (see comments in `render.yaml`):

- **One platform:** put `web`, `api`, and Postgres all on [Railway](https://railway.app) or
  [Render](https://render.com).
- **Split:** frontend on [Vercel](https://vercel.com), backend + database on Railway/Render.

The included `render.yaml` provisions all three boxes. Set the environment variables from `.env.example`
in the platform's dashboard — never commit real secrets.

> Validate the blueprint with `render blueprint validate` (or generate one from the Render dashboard)
> before relying on it; infra schemas drift.

## Environment variables

| Variable        | Where | Example |
|-----------------|-------|---------|
| `DATABASE_URL`  | api   | `postgresql://user:pass@host/db` |
| `CORS_ORIGIN`   | api   | your deployed frontend's URL |
| `PORT`          | api   | usually injected by the platform |
| `VITE_API_URL`  | web   | your deployed API's URL (baked in at **build** time) |

## License

MIT — see [LICENSE](./LICENSE).
