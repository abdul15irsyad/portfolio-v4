# Portfolio v4

Personal portfolio to showcase projects I've created or been involved in, plus a blog.

Live: https://irsyadabdul.my.id

## Tech Stack

- Next.js 16 (App Router), React 19, TypeScript
- Mantine + Bootstrap 5 (UI), Framer Motion / AOS (animation)
- Prisma 5 + PostgreSQL
- Redis (cache and rate limiting)
- TanStack Query, react-hook-form + zod, i18next (en / id)
- Sentry (error tracking), Vercel Speed Insights, Google Analytics

## Requirements

- Node.js 20+ (see `.nvmrc`)
- PostgreSQL and Redis (or use Docker Compose below)

## Getting Started

```bash
cp .env.example .env     # then fill in the values
npm install              # also runs `prisma generate`
npm run migrate          # apply database migrations
npm run seed             # optional: seed fake data
npm run dev              # http://localhost:4000
```

## Environment Variables

| Variable                              | Description                                                                 |
| ------------------------------------- | --------------------------------------------------------------------------- |
| `NEXT_PUBLIC_ENV`                     | `local`, `development`, `staging` or `production`. Sentry is off on `local` |
| `NEXT_PUBLIC_BASE_URL`                | Public site URL, used for metadata and sitemap                              |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID`       | Google Analytics measurement ID                                             |
| `NEXT_PUBLIC_EXPERIMENTAL`            | Enables experimental features (contact-me API)                              |
| `NEXT_PUBLIC_IS_READ_BLOG_FROM_ARRAY` | Read blogs from `src/data/blogs.data.ts` instead of the database            |
| `DATABASE_URL`                        | PostgreSQL connection string                                                |
| `REDIS_URL`                           | Redis connection string (defaults to `redis://localhost:6379/0`)            |
| `NEXT_PUBLIC_SENTRY_DSN`              | Sentry DSN for the browser                                                  |
| `SENTRY_DSN`                          | Sentry DSN for the server                                                   |
| `SENTRY_AUTH_TOKEN`                   | Uploads source maps at build time (CI only)                                 |

`.env.example` also lists `POSTGRES_*` variables, which are only used by Docker Compose.

## Scripts

| Script                              | Description                      |
| ----------------------------------- | -------------------------------- |
| `npm run dev`                       | Dev server on port 4000          |
| `npm run build` / `npm start`       | Production build / server        |
| `npm run lint` / `npm run lint:fix` | ESLint (includes Prettier rules) |
| `npm run typecheck`                 | `tsc --noEmit`                   |
| `npm run format`                    | Prettier                         |
| `npm run migrate` / `push` / `seed` | Prisma migrate / db push / seed  |

`npm run build` queries the database (blog pages are pre-rendered), so `DATABASE_URL` must be reachable.

## Docker

```bash
# .env must define POSTGRES_PASSWORD (see .env.example)
docker compose up --build   # app on http://localhost:4002
```

`NEXT_PUBLIC_*` values are inlined at build time, so they are passed as build args
in `docker-compose.yaml`. The image uses Next.js `standalone` output and runs as a
non-root user.

## Project Structure

```
src/
  app/        routes, page components and API routes (app/api)
  data/       static content (portfolios, blogs, work experience, ...)
  lib/        prisma, redis, i18n, sentry setup
  services/   database access and business logic
  utils/      shared helpers
```

## CI

GitHub Actions (`.github/workflows/ci.yml`) runs lint and type check on every pull request and push to `main`.
