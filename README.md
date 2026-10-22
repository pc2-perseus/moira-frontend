# Moira frontend

React + TypeScript SPA using React Router, Tailwind CSS, TanStack Query, Axios, and Hey API.

Set `VITE_API_URL` in `.env` to the Moira API URL. The example environment file uses the local backend.

## Get started

Requires Node.js and npm.

```bash
npm ci
cp .env.example .env
npm run dev
```

Open http://localhost:5173. Set `VITE_API_URL` in `.env` to use a different API URL. `API_URL` can be injected
at container startup by setting the `API_URL` environment variable, which overrides `VITE_API_URL`.
The backend must set `FRONTEND_URL` to this frontend's URL so its login callback returns here and allows
credentialed API requests from this origin.

## Commands

| Task                           | Command                |
| ------------------------------ | ---------------------- |
| Start dev server               | `npm run dev`          |
| Generate OpenAPI types and SDK | `npm run api:generate` |
| Check TypeScript               | `npm run typecheck`    |
| Check ESLint and Prettier      | `npm run lint`         |
| Run tests                      | `npm test`             |
| Build the SPA                  | `npm run build`        |

OpenAPI types and an SDK are generated from the backend contract. Never put secrets in `VITE_` variables; they are
exposed to the browser.

API generation reads `/openapi.json` from `VITE_API_URL` in the environment or `.env`.
The generated client reads its configuration from `app/lib/config.ts` and does not embed a backend address.

The workspace loads its complete hierarchy and providers from `/nbs` as `{"nbs": [...]}`.
Each site contains `org_units` and `betreiberstandorte`; organizations recursively contain
`org_units` and `research_units`. Research units are leaves and always have a parent organization.
Read models omit `parent_id`, while backend research write requests require it.
The generated types describe the nested data; the frontend only walks it for selection,
breadcrumbs, and filtering. Site, organization, and research tree items use the generated
models directly, with structural field checks for shared details and selection code.
There is no frontend node wrapper or runtime model class.
The session hook unwraps `{"user": {...}}` from
`/security/me`. Provider API-key endpoints use `/admin/nbs`; login and logout remain browser redirects.

The home route renders the workspace from `app/features/workspace/`. The sidebar tree lists all NBS covered by
the user's staff entitlements as selectable roots, with their organization and research units underneath.
The first NBS is initially selected and its overview is shown. Clicking a site opens its overview and providers;
clicking a unit opens its details. Branches start expanded, and selection preserves the filter and expansion state.
On mobile, selecting a site or unit closes the drawer; expanding a branch leaves it open.
Selection, filtering, and expansion stay in React state and reset on refresh, without URL or browser-storage persistence.

One hierarchy request loads all accessible site trees so the sidebar can filter names and short codes across
every site, keeping matching ancestors visible. The tree has a shared loading/error/retry state.
Providers are rendered directly from the selected site's embedded array, already filtered by the backend for
that NBS's user grants. There are no standalone provider or unit requests and no separate provider loading state.
The account menu and logout action remain in the sidebar footer.
The sidebar shows skeleton rows while the complete hierarchy loads.
Site, organization, and research details share their heading and overview, with kind-specific sections.
Each details page also includes the same static Paderborn resource usage example; those figures are placeholders
and do not request or modify backend data.
`/security/me` now exposes `nbs_access`, a mapping of entitlement NBS codes to their provider-code grants. Existing
single-NBS sessions require signing in again. The backend's `staff-multi` mock user can exercise NBS switching.
