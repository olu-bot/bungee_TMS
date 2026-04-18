# Bungee Connect TMS

Transportation management workspace for brokers and 3PL teams: **loads**, **dispatch**, **customers**, **billing**, **payroll**, and **audit** flows on a multi-tenant Prisma data model, with **NextAuth** credentials sign-in and **role-based navigation**.

---

## Stack

| Layer | Technology |
|--------|------------|
| App framework | [Next.js 15](https://nextjs.org/) (App Router) |
| UI | React 19, Tailwind CSS, Framer Motion |
| Data | [Prisma 5](https://www.prisma.io/) ORM |
| Auth | [NextAuth.js v5](https://authjs.dev/) (beta) + Prisma adapter |
| Validation | [Zod](https://zod.dev/) |
| Tables / async | TanStack Table, TanStack Query |
| Tests | [Vitest](https://vitest.dev/) |

---

## Features

- **Marketing home** (`/`) with theme toggle and workspace entry.
- **Authenticated dashboard** with sidebar, topbar, collapsible nav, and bold typography on the main column.
- **RBAC** via `lib/rbac.ts`: permissions map to `UserRole` (Admin, Dispatcher, Billing, Driver Manager, Read-only). Sidebar items hide when the role lacks the required permission.
- **Core modules** (live UI + data where noted):
  - Dashboard overview (KPIs, priorities, timeline)
  - Loads grid with API-backed TanStack Table and status pipeline
  - Dispatch board, customers, drivers, assets, carriers
  - Billing (invoices), payroll (stubs), settings, audit timeline + raw feed
- **Staged modules** (placeholder shell, same layout system): Orders, Quotes, Manifests, Tasks, Financial line items, Receivables, Analytics, Partners, Rating, Other boards, Shared with me (`components/layout/module-placeholder.tsx`).
- **API routes** (selected): `GET/PATCH` loads, `GET` invoices, NextAuth handler under `app/api/auth/[...nextauth]`.

---

## Prerequisites

- **Node.js** 20+ (recommended; matches current Next/React toolchain)
- **npm** (lockfile committed)

Optional:

- **Docker** — `npm run db:up` starts Postgres via `docker-compose.yml` if you prefer Postgres over local SQLite.

---

## Quick start

```bash
git clone https://github.com/olu-bot/bungee_TMS.git
cd bungee_TMS
npm install
```

### Environment

Copy the example env and adjust if needed:

```bash
cp .env.example .env
```

| Variable | Purpose |
|----------|---------|
| `DATABASE_URL` | Prisma connection string. Default in `.env.example` uses SQLite `file:./dev.db` under `prisma/`. For Postgres, use a `postgresql://…` URL. |
| `AUTH_SECRET` | NextAuth signing secret. **Required in production.** If unset locally, a dev fallback may be used (see `lib/auth-constants.ts`). |
| `AUTH_URL` | Canonical app URL (e.g. `http://localhost:3000` for local dev). |

`prisma/dev.env` is loaded by Prisma CLI scripts (`dotenv -e prisma/dev.env`); keep `DATABASE_URL` aligned with `.env` or your chosen DB.

### Database

```bash
npm run db:generate
npm run db:push
npm run db:seed
```

Seed creates **Bungee Logistics Demo** with users (all passwords **`Demo123!`**):

| Email | Role |
|-------|------|
| `admin@bungeeconnect.demo` | Admin |
| `dispatcher@bungeeconnect.demo` | Dispatcher |
| `billing@bungeeconnect.demo` | Billing |
| `driver-mgr@bungeeconnect.demo` | Driver Manager |
| `readonly@bungeeconnect.demo` | Read-only |

### Run the app

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000), sign in at `/sign-in`, then use `/dashboard` and the sidebar modules.

---

## Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Next.js dev server |
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `npm run lint` | ESLint (Next lint) |
| `npm run test` | Vitest (single run) |
| `npm run test:watch` | Vitest watch mode |
| `npm run db:generate` | `prisma generate` |
| `npm run db:push` | Push schema (dev) |
| `npm run db:migrate` | Create/apply migrations |
| `npm run db:seed` | Run `prisma/seed.ts` |
| `npm run db:studio` | Prisma Studio |
| `npm run db:up` | Docker Compose (Postgres) |

---

## Project layout (high level)

```
app/
  (auth)/          # Sign-in
  (dashboard)/     # Shell routes (dashboard, loads, billing, …)
  api/             # REST + NextAuth
components/
  dashboard/       # Overview widgets
  home/            # Marketing page
  layout/          # App shell, sidebar, topbar, placeholders
  ui/              # Cards, table, KPIs, chips, etc.
features/loads/    # Loads table + status helpers
lib/               # Auth, DB, RBAC, Zod schemas, enums, stores
prisma/            # schema.prisma, seed, dev.env
styles/globals.css
```

Navigation source of truth: **`lib/navigation.ts`** (`MAIN_NAV`).

---

## Database notes

- Default developer setup targets **SQLite** (`prisma/schema.prisma` `provider = "sqlite"`). Switch provider/URL for **Postgres** in production and run migrations accordingly.
- Local SQLite files under `prisma/` are **gitignored**; regenerate with `db:push` + `db:seed`.

---

## Roles and permissions

Permissions are string literals (e.g. `loads:read`, `dispatch:board`, `billing:read`). Each role receives a subset in `lib/rbac.ts`. Server routes call `requirePermission()` from `lib/auth-server.ts` where enforcement is needed.

---

## Production checklist

- Set strong **`AUTH_SECRET`** and **`DATABASE_URL`** for your host.
- Run **`npm run build`** in CI before deploy.
- Configure **`AUTH_URL`** (and callback URLs) for your production domain.
- Review **middleware** (`middleware.ts`) for public vs protected paths.

---

## Repository

Remote: [github.com/olu-bot/bungee_TMS](https://github.com/olu-bot/bungee_TMS)

---

## License

Private / all rights reserved unless the repository owner adds an explicit OSS license.
