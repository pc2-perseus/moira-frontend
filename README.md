# Moira frontend

React + TypeScript SPA using React Router Framework Mode, Tailwind CSS, shadcn/ui, TanStack Query, Axios, and Hey API.

Moira (Μοίρα, “share”) is intended to help authorized user sites (NBS) distribute their hpcFachCluster.nrw Tier3 allocations across organizational groups and research units. An NBS may have allocations from multiple operator sites; research units correspond to PERSEUS projects. The frontend currently runs without a backend in mock mode.

## Get started

Requires Node 26 and npm.

```bash
npm ci
cp .env.example .env
npm run api:generate
npm run dev
```

Open http://localhost:5173 (contingent workspace) or http://localhost:5173/api-demo (API health example). `npm install` also works when changing dependencies; use `npm ci` to install from the lockfile. The contingent data is **illustrative and read-only**.

## Everyday commands

| Task                                                     | Command                           |
| -------------------------------------------------------- | --------------------------------- |
| Start dev server                                         | `npm run dev`                     |
| Generate OpenAPI types and SDK from the temporary schema | `npm run api:generate`            |
| Generate from a running FastAPI backend                  | `npm run api:generate:backend`    |
| Check TypeScript                                         | `npm run typecheck`               |
| Check ESLint and Prettier                                | `npm run lint`                    |
| Format files                                             | `npm run format`                  |
| Run unit/component tests                                 | `npm test`                        |
| Install Playwright Chromium (once)                       | `npx playwright install chromium` |
| Run browser smoke test                                   | `npm run test:e2e`                |
| Build the SPA                                            | `npm run build`                   |

## Add shadcn/ui components

shadcn/ui is already configured in `components.json` with Tailwind v4 and the `@/` aliases. Add only the primitives you
need:

```bash
npx shadcn@latest add textarea
```

Components go in `app/components/ui/`. Button, Card, Alert, Badge, Skeleton, and Separator are already present. Import components via `@/components/ui/textarea`, etc.

## API generation and backend mode

Without a backend, `npm run api:generate` reads the **temporary** `openapi/placeholder.json`. When FastAPI is available:

```bash
# Start FastAPI separately on http://localhost:8000; verify /openapi.json exists.
npm run api:generate:backend
# Or use a different OpenAPI URL:
OPENAPI_URL=http://localhost:8000/openapi.json npm run api:generate
```

Review changes in `app/lib/api/generated/`, then map feature API functions to the real generated endpoints/types.
**Never edit generated files or copy their request/response models by hand.** The placeholder's `/health` and `/example`
endpoints are examples, not the final backend contract.
The contingent workspace uses frontend-only demo shapes until Moira's quota API exists; replace these with generated types when that contract is available.

`.env.example` contains the defaults:

```env
VITE_API_BASE_URL=/api
VITE_USE_MOCK_API=true
```

Set `VITE_USE_MOCK_API=false` in `.env` to use the backend. The dev server proxies `/api/*` to `http://localhost:8000`
without rewriting paths; the backend must serve that prefix, or the proxy must be adjusted to match its routes. Never
put secrets in `VITE_` variables; they are exposed to the browser.

## How it fits together

```text
React component → feature query hook → TanStack Query → feature API function
                                                       ├─ local demo data (default)
                                                       └─ generated SDK → shared Axios → FastAPI
FastAPI /openapi.json → Hey API generation → generated types and SDK
```

| Location                                                     | Purpose                                                         |
| ------------------------------------------------------------ | --------------------------------------------------------------- |
| `app/root.tsx`, `app/routes.ts`, `app/routes/`               | App shell, Query provider, `/`, `/api-demo`, and not-found page |
| `app/features/contingents/`                                  | Collapsible hierarchy, site-specific allocation table, queries  |
| `app/features/system-status/`                                | Example feature: API function, query hook, and status card      |
| `app/components/ui/`, `components.json`, `app/app.css`       | shadcn/ui primitives and Tailwind styling                       |
| `app/lib/api/config.ts`, `axios.ts`, `errors.ts`             | Mock switch, one Axios instance, and normalized errors          |
| `app/lib/api/generated/`, `openapi-ts.config.ts`, `openapi/` | Generated client/types, generator config, temporary contract    |
| `app/lib/query-client.ts`                                    | Shared TanStack Query configuration                             |
| `tests/`, `e2e/`                                             | Vitest tests and Playwright browser smoke test                  |

For deployment, serve `build/client` and route unknown URLs to `index.html`.

## Product boundaries

The full-width demo workspace has a collapsible hierarchy sidebar and a table for each selection. The table shows per-operator parent-relative shares, calculated absolute allocations, reported usage, and research-unit CIDs. The shown NBS, phase, operator sites, resources, and usage are examples, not authoritative configuration.

Backend contracts are still needed for CAAI login (`login.hpc.nrw`) and `hpc_support_staff` authorization, persistent group management, operator/NBS/resource and phase configuration, usage ingestion, and PERSEUS Core synchronization. The compute-project layer is explicitly deferred. Do not use the mock editor to make real quota decisions.
