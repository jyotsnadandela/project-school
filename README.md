# Project School

AI-powered school finder for Hyderabad and nearby areas.

## Required environment variables

Copy `.env.example` to `.env` and fill in:

- `DATABASE_URL` — Neon Postgres connection string
- `OPENAI_API_KEY` — OpenAI API key
- `NEXT_PUBLIC_APP_NAME` — optional public app name (default: Project School)

## Local development

```bash
npm install
npx prisma migrate dev
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Generate Prisma client, deploy migrations, build Next.js |
| `npm start` | Start production server |
| `npm run migrate` | Run Prisma migrations in development |

## API

- `GET /api/health` — health check
- `POST /api/schools/search` — search schools by fee, playground, city
- `GET /api/schools/top?limit=10` — top affordable schools with playgrounds

## Deployment

Set these **required** environment variables in your hosting environment (e.g. Vercel):

- `OPENAI_API_KEY`
- `DATABASE_URL`

Optional: `NEXT_PUBLIC_APP_NAME`.

The `build` script runs `prisma generate`, `prisma migrate deploy`, then `next build`. See [`vercel.json`](vercel.json).

When OpenAI is unavailable or over quota, search enrichment falls back to curated Hyderabad stub school data so the app remains usable.
