# SpendWise Frontend

Frontend-only instructions. Workspace-level `../AGENTS.md` also applies, but its frontend bullets are stale: this repo has no `pages/api/` tree, and its `NEXT_PUBLIC_API_URL` guidance contradicts the current code. This file wins for `spendwise-fe`.

## Commands

Run from this directory with pnpm:

- `pnpm dev` — Next.js Pages Router, port `5173`, Turbopack.
- `pnpm check` — format check -> lint -> type-check. `pnpm run-checks` adds Vitest; this is the pre-push gate.
- `pnpm test` — Vitest one-shot run. Focus a file with `pnpm test path/to/file.test.ts`; use `pnpm test:watch` while iterating and `pnpm test:coverage` for coverage.
- `pnpm build` — Next build plus `next-sitemap` using `next-sitemap.config.js`; generated sitemap/robots are gitignored.
- `pnpm format` — Prettier write for `.ts`/`.tsx`/`.mts`; imports sort third-party, `@/`, then relative.
- Pre-commit runs `lint-staged` (Prettier + ESLint on staged TS/JS); commit messages must be conventional (commitlint).
- CI is `.github/workflows/ci.yml`: install, `pnpm check`, `pnpm test`, `pnpm build`.

## Testing

- Vitest config is `vitest.config.mts` (jsdom, React plugin, `@/` alias); global setup is `vitest.setup.ts` (jest-dom matchers, RTL cleanup, `matchMedia` stub).
- Test files use explicit Vitest imports (`describe`, `it`, `expect`) and live beside the source as `*.test.ts(x)`.
- Lint runs with `--max-warnings=0`; don't leave unused imports or variables.

## Environment and API routing

- The browser does **not** call the backend directly. `api/index.ts` creates Axios with `baseURL = NEXT_PUBLIC_API_URL`; request paths are already `/api/...`; `next.config.ts` rewrites `/api/:path*` to `API_URL/:path*`.
- Therefore `NEXT_PUBLIC_API_URL` must be the **frontend origin** (e.g. `http://localhost:5173`), **not** the backend and **not** something ending in `/api/v1`.
- `API_URL` must be the **backend base including `/api/v1`** (e.g. `http://localhost:8090/api/v1`). The fallback in `next.config.ts` is stale (`http://localhost:3001`); always set `API_URL` explicitly.
- `LANDING_VIEW=true` changes `/` to the landing page (`pages/index.tsx` server props), and `_app.tsx` skips dashboard providers for `landingView`/`docsView` page props. The dashboard lives at `/dashboard`, public docs at `/docs`, and all other routes work in both modes. Set it to `false` for dashboard-at-`/` work; if the landing page appears unexpectedly, check this variable.
- There is no `proxy.ts`/middleware anymore: landing-mode routing is handled at the page level. Do not add `middleware.ts`. Next App Router is not used.

## Structure and state

- `pages/*` are thin route wrappers; screens live in `lib/containers/*`, reusable UI in `lib/components/*`, request hooks in `api/*`.
- Dashboard pages should render inside `BaseLayout`, which provides the sidebar, global add-record dialog, and `SummaryProvider`. `_app.tsx` provides Snackbar -> ColorScheme -> QueryClient -> Period -> Categories.
- `usePeriodContext().range` (`YYYY-MM-DD` from/to) drives records and summaries. Read the period range instead of computing months independently.
- React Query defaults: 10 min stale/gc, no window-focus refetch. Records/categories/summary override to 2 min and `retry: 3`.
- Mutation hooks must call `invalidateOnChange(queryClient, QueryKeys.RECORDS)` (or CATEGORIES/BUDGETS), not ad-hoc invalidation. `constants/QueryInvalidation.ts` walks the dependency graph to refresh summaries and budget progress; skipping it leaves the dashboard stale.
- Follow the `api/<domain>/<operation>.ts` pattern, export a `useXAPI` hook, use `PrivateAxios` (the name does **not** imply auth—there is no auth interceptor) and `QueryKeys`.

## Records and money

- `normalizeRecord` forces amounts positive. The record `type` controls the sign in the UI (expenses display negative); do not persist negative amounts or derive the type from the amount.
- List responses return `TRecord` (includes `balance` and `createdAt`); create/edit forms use `Record`. `useRecords` keeps a separate `localRows` array that is updated after mutations while the server query also invalidates.
- Record validation lives in `validations/Record.ts`; dates are `YYYY-MM-DD`, and money is hard-coded to `en-IN`/`INR` across utils and charts.

## MUI v9 conventions

- Use `Grid size={{ xs: 12, md: 6 }}`, not the old `item`/`xs` props.
- Use `slotProps` (`slotProps.inputLabel`, `slotProps.htmlInput`) instead of deprecated `InputProps`/`inputProps`.
- Theme mode is MUI `useColorScheme` + `InitColorSchemeScript` in `_document.tsx`, storage key `theme`. Use `useColorMode`; do not add a second theme provider or localStorage persistence.