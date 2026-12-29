# SpendWise

A self-hostable personal finance platform built around one principle: **your financial data should stay with you.** SpendWise tracks income, expenses, transfers, budgets, savings goals, and analytics from a deployment you control — no vendor-owned database, no lock-in.

This repository (`spendwise-fe`) is the **Next.js + Material UI dashboard** — the primary entry point users interact with. It talks to a separate backend API and, optionally, an MCP server for AI-assisted workflows.

| Component                | Repository                                                     | Role                                     |
| ------------------------ | -------------------------------------------------------------- | ---------------------------------------- |
| **Frontend** (this repo) | [`spendwise-fe`](https://github.com/aayushsiwa/spendwise-fe)   | Web dashboard (Next.js + MUI)            |
| **Backend**              | [`spendwise-be`](https://github.com/aayushsiwa/spendwise-be)   | Go + Gin REST API and database           |
| **MCP server**           | [`spendwise-mcp`](https://github.com/aayushsiwa/spendwise-mcp) | Exposes SpendWise tools to AI assistants |

## How it fits together

```text
Browser
  ↓
spendwise-fe  ──→  spendwise-be  ──→  SQLite / Postgres / MySQL
                        ↑
AI assistant ──→  spendwise-mcp
```

The backend API is mounted under `/api/v1`. The frontend reaches it via two environment variables (see below), and the MCP server is a thin adapter over the same API.

## Features

**Transactions**
Track every financial movement as a record of type `income`, `expense`, or `transfer`. The records screen is an editable MUI X Data Grid with pagination, text search, and filters by date range, category, and type. Rows are color-coded by transaction type (income / expense / transfer) and amounts follow sign conventions — expenses shown negative/red, income and transfers positive.

**Categories**
Organize records with categories that carry a custom name, icon, and color. Categories power filtering, charts, and budget assignment, and keep analytics meaningful.

**Budgets**
Set a spend limit per category for a given month and year. The dashboard shows budget progress as cards and a radar chart (displayed when at least three categories are available), surfacing how much is spent versus budgeted and warning as limits are approached.

**Savings goals**
The backend supports savings targets with a goal amount, optional current amount, target date, and status (active / achieved / abandoned). A dedicated goals screen is not implemented in this dashboard yet.

**Summaries**
A monthly snapshot of income, expenses, net flow, and opening/closing balance — the at-a-glance view of where your money stands for any period.

**Analytics**
Go deeper with trend line charts, top-spending category breakdowns, a spending heatmap, and month-over-month comparisons. Money is formatted in `en-IN` / `INR` to match the rest of the app.

**Import & export**
Bring existing data in via CSV import (CSV import tolerates varied column names) and export records to CSV at any time so your data stays portable. The backend also exposes JSON import for API and MCP clients.

**Theming**
Switch between light, dark, and system modes; the entire UI adapts through the shared MUI theme tokens.

**AI integration**
Pairs with the [`spendwise-mcp`](https://github.com/aayushsiwa/spendwise-mcp) server so AI assistants can query records, manage categories/budgets/goals, and read summaries through your own backend. When using AI assistants through MCP, financial records are sent to the AI model provider (e.g., Anthropic, OpenAI) for processing. Data sharing and retention are governed by the AI provider's terms; self-hosted or otherwise isolated deployments of SpendWise itself do not share data with third parties.

## Tech stack

- **Framework:** Next.js (Pages Router) 16, React 19, TypeScript.
- **UI:** Material UI v9, MUI X Data Grid, MUI X Charts, Emotion.
- **Data:** TanStack Query (React Query) for server-state, Axios for HTTP.
- **Testing:** Vitest, React Testing Library, jsdom.
- **Tooling:** ESLint, Prettier (with import sorting), Husky, lint-staged, commitlint, GitHub Actions.

## Getting started

### Prerequisites

- A running [`spendwise-be`](https://github.com/aayushsiwa/spendwise-be) instance (defaults to `http://localhost:8090`).
- Node.js + pnpm.

### Install and run

```sh
cp .env.example .env
# API_URL: backend base including /api/v1, e.g. http://localhost:8090/api/v1
# NEXT_PUBLIC_API_URL: frontend origin, e.g. http://localhost:5173
pnpm install
pnpm dev
```

The dev server runs on **port 5173** with Turbopack.

### Environment variables

| Variable              | Example                         | Purpose                                                                                                                                                                                                    | Default                                                                                           |
| --------------------- | ------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| `API_URL`             | `http://localhost:8090/api/v1`  | Backend base for Next.js rewrites and browser-opened `/api/*` links (e.g. CSV export). Must include the `/api/v1` prefix.                                                                                  | None (`next.config.ts` falls back to `http://localhost:3001`, which is stale—set this explicitly) |
| `NEXT_PUBLIC_API_URL` | `http://localhost:5173`         | Frontend origin used as the Axios base URL. Requests use same-origin `/api/*` paths, which Next rewrites to `API_URL`. Do not set this to the backend or append `/api/v1`.                                 | None (required)                                                                                   |
| `LANDING_VIEW`        | `true` \| `false`               | Serve the public landing page at `/`. When exactly `true`, the dashboard moves to `/dashboard` and `/docs` serves the documentation; all other routes and `/api/*` rewrites behave the same in both modes. | `false`                                                                                           |
| `SITE_URL`            | `https://spendwise.example.com` | Public frontend origin used by `next-sitemap` when generating sitemap and robots URLs.                                                                                                                     | `http://localhost:5173`                                                                           |
| `NODE_ENV`            | `development` \| `production`   | Standard Next.js environment variable controlling build mode.                                                                                                                                              | Set by Next.js                                                                                    |

Browser requests go to same-origin `/api/*` (for example `/api/records`), then Next rewrites them to `${API_URL}/records`. Pointing `NEXT_PUBLIC_API_URL` at the backend base would produce paths such as `/api/v1/api/records`.

Set `LANDING_VIEW=true` in the frontend server environment to serve the landing page at `/`. The dashboard stays reachable at `/dashboard`, documentation at `/docs`, and application routes plus `/api/*` rewrites keep working in both modes. Leave it unset or set it to any other value to keep the dashboard at `/` — no marketing-related environment variables are needed for normal use. The landing page and the docs page make no backend requests, so they render without a running backend.

### Useful scripts

| Command                             | What                                                                |
| ----------------------------------- | ------------------------------------------------------------------- |
| `pnpm dev`                          | Dev server (port 5173, Turbopack).                                  |
| `pnpm build`                        | Production build plus sitemap/robots generation via `next-sitemap`. |
| `pnpm start`                        | Start the production build.                                         |
| `pnpm lint`                         | ESLint with zero warnings allowed.                                  |
| `pnpm type-check`                   | `tsc --noEmit`.                                                     |
| `pnpm format` / `pnpm format:check` | Prettier write / check.                                             |
| `pnpm test`                         | Vitest.                                                             |
| `pnpm run-checks`                   | Lint + type-check + format-check + test.                            |

## Project structure

- `pages/` — thin route wrappers (each page renders a container inside `BaseLayout`). Includes `dashboard.tsx` (stable dashboard route, active at `/dashboard` in landing mode) and `docs.tsx` (the public documentation page).
- `lib/containers/` — screen-level containers (Transactions, Analytics, Budgets, Categories, UploadCSV, Home, Landing, Docs).
- `lib/components/` — reusable UI (Records table, charts, budget progress, sidebar, theme toggle, `PublicLayout`/`CodeBlock` for the public pages, etc.).
- `lib/context/` — providers and hooks for period, categories, summary, snackbar, and color mode.
- `lib/hooks/` — shared React Query hooks such as `useRecords`.
- `api/` — typed Axios client and per-domain request/mutation hooks.
- `constants/` — query keys and invalidation graph, API config, currency, and record constants.
- `types/`, `utils/`, `validations/` — shared types, formatting/date helpers, and record validation.
- `theme/` — MUI theme (light/dark/system).
- `vitest.config.ts`, `vitest.setup.ts` — test runner, jsdom setup, and Testing Library matchers.
- `next-sitemap.config.js` — sitemap/robots configuration used by `postbuild`.

## Code quality

- Pre-commit runs `lint-staged`: Prettier then ESLint on staged TS/JS files.
- Pre-push runs `pnpm run-checks`; CI additionally runs the production build.
- Vitest uses jsdom and Testing Library. Test files sit next to their source as `*.test.ts` / `*.test.tsx`.
- Commits follow the conventional-commit spec via commitlint.
- Prettier uses `@trivago/prettier-plugin-sort-imports` (third-party, then `@/`, then relative).

## Related repositories

- Backend API & database: <https://github.com/aayushsiwa/spendwise-be>
- MCP server for AI assistants: <https://github.com/aayushsiwa/spendwise-mcp>

> **Privacy note:** SpendWise is intended to be deployed by you. This frontend only talks to the backend URL you configure; the backend reads and writes solely to the database you configure. No third-party data sharing applies to self-hosted or otherwise isolated deployments. If using AI integration through MCP, financial records are sent to the AI model provider for processing, subject to that provider's data retention and telemetry practices. If you expose any component publicly, you are responsible for authentication, network access, TLS, backups, and hardening.
