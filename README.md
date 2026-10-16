# Moira frontend

React + TypeScript SPA using React Router, Tailwind CSS, TanStack Query, Axios, and Hey API.

The frontend connects directly to the Moira API at `http://127.0.0.1:9090` by default.

## Get started

Requires Node.js and npm.

```bash
npm ci
cp .env.example .env
npm run dev
```

Open http://localhost:5173. Set `VITE_API_BASE_URL` in `.env` to use a different API URL. `VITE_API_URL` can be injected
at container startup with `GATEWAY_URL`.

## Commands

| Task                                  | Command                                                              |
| ------------------------------------- | -------------------------------------------------------------------- |
| Start dev server                      | `npm run dev`                                                        |
| Generate OpenAPI types and SDK        | `npm run api:generate`                                               |
| Generate from a different OpenAPI URL | `OPENAPI_URL=https://example.test/openapi.json npm run api:generate` |
| Check TypeScript                      | `npm run typecheck`                                                  |
| Check ESLint and Prettier             | `npm run lint`                                                       |
| Run tests                             | `npm test`                                                           |
| Build the SPA                         | `npm run build`                                                      |

OpenAPI types and an SDK are generated from the backend contract. Never put secrets in `VITE_` variables; they are
exposed to the browser.

For deployment, serve `build/client` and route unknown URLs to `index.html`.
