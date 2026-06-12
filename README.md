# Monorepo Template

End-to-end type-safe fullstack app: React + Hono + Drizzle, powered by Bun.

## Prerequisites

- [Bun](https://bun.sh/) (runtime, package manager, everything)
- [Docker](https://www.docker.com/) (for PostgreSQL)

## Quick Start

```bash
bun run setup
```

This single command will:
1. Install all dependencies
2. Start PostgreSQL in Docker
3. Generate and run database migrations
4. Seed the database with sample data

Then start developing:

```bash
bun run dev
```

This starts three processes in parallel:
- **API server** at `http://localhost:3000` (with hot reload)
- **Web app** at `http://localhost:5173` (Vite dev server)
- **Type watcher** that keeps API type declarations fresh

Open `http://localhost:5173` to see the app.

## View the Database

```bash
bun run db:studio
```

This opens Drizzle Studio, a browser-based UI for browsing and editing your database.

## Migration Workflow

When you change the database schema:

1. Edit the schema in `packages/db/src/schema/`
2. Generate a migration: `bun run db:generate`
3. Apply it: `bun run db:migrate`

Migrations are SQL files in `packages/db/migrations/` — review them before applying.

## How the End-to-End Typing Works

The database schema (Drizzle) is the single source of truth. Zod validation schemas are derived from it via `drizzle-zod`. The Hono API uses these schemas for request validation and exports its route types as `AppType`. The React frontend imports `AppType` through TypeScript project references (consuming prebuilt `.d.ts` files, not source) and uses the `hc` client for fully typed API calls. Changing a DB column surfaces as a type error all the way to the React component after running `bun run typecheck`.

## Adding a New Feature

Follow the `tasks` slice as a pattern:

1. **Schema** — Add a table in `packages/db/src/schema/`, export it from `packages/db/src/schema/index.ts`
2. **Validation** — Derive Zod schemas in `packages/db/src/validation.ts` using `createInsertSchema`/`createSelectSchema`
3. **Migration** — Run `bun run db:generate` then `bun run db:migrate`
4. **API routes** — Create a route file in `apps/api/src/routes/`, chain methods for RPC type inference, mount it in `apps/api/src/index.ts` via `.route()`
5. **Frontend** — Use the `hc` client (`apps/web/src/client.ts`) with TanStack Query in your components

## Available Scripts

| Script | Description |
|---|---|
| `bun run setup` | One-shot: install, start DB, migrate, seed |
| `bun run dev` | Start API + web + type watcher |
| `bun run build` | Production build |
| `bun run typecheck` | Type-check all packages (`tsc -b`) |
| `bun run lint` | Lint with Biome |
| `bun run format` | Format with Biome |
| `bun run check` | Lint + format + typecheck |
| `bun run test` | Run tests with Vitest |
| `bun run db:up` | Start PostgreSQL |
| `bun run db:down` | Stop PostgreSQL |
| `bun run db:generate` | Generate migration from schema changes |
| `bun run db:migrate` | Apply pending migrations |
| `bun run db:seed` | Seed the database |
| `bun run db:studio` | Open Drizzle Studio (DB browser) |

## Project Structure

```
apps/api/       → @repo/api   — Hono backend (exports AppType for RPC)
apps/web/       → @repo/web   — React + Vite SPA (TanStack Query + hc client)
packages/db/    → @repo/db    — Drizzle schema, migrations, Zod validation
packages/shared/→ @repo/shared — Env validation, shared types/constants
```
