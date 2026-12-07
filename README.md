# Moira frontend

![Moira UI](/docs/ui.png 'Moira UI')

Moira is a simple web application for managing computing resource distribution in universities. There are two types of
universities: "Betreiberstandort" (provides resources) and "Nutzungsberechtigter Standort" (consumes resources, short
NBS).
After authenticating, the user can manage organization and research units for their NBS. Organization units are groups
of research units. Research can be viewed as individual computing projects. This constructs a tree hierarchy:

```text
University of Paderborn           (NBS)
├── Computer Science Department   (organization unit)
│   ├── meier                     (research unit)
│   └── mueller                   (research unit)
└── Physics Department            (organization unit)
    └── mctc                      (research unit)
```

Each organization and research unit is linked to resources provided by their Betreiberstandort, e.g. `cpu_core_hours`.
The user can enter _weights_ for each resource, which are used to calculate the available resource usage of a research
unit. Let's look at an example: say `meier` has weight `2` but `mueller` has weight `1`. This translates to: `meier`
should roughly have twice the amount of resources compared to `mueller`. Everything else has weight `1.0`:

```text
University of Paderborn
├── Computer Science Department   0.5
│   ├── meier                     2
│   └── mueller                   1
└── Physics Department            1
    └── mctc                      1
```

Now let's say `Paderborn` has `10.000 cpu_core_hours` available at provider `Aachen`.

```text
University of Paderborn           10.000
├── Computer Science Department   5.000
│   ├── meier                     3.333
│   └── mueller                   1.667
└── Physics Department            5.000
    └── mctc                      5.000
```

The UI will calculate the absolute values from the weights and display them. Neat trick: If the user already has the
absolute values, they can enter them as weights. If `Computer Science Department` should get `4000 cpu_core_hours` and
`Physics Department` should get `6000 cpu_core_hours`, the user can simply enter weights `4000` and `6000`. This is
because the absolute value is `weight / sum_of_weights`.

## Technologies used

- Node and npm
- React
- TypeScript SPA using React Router
- Tailwind CSS
- TanStack Query
- Axios
- Hey API

## Get started

Use Node.js 26 and npm to match CI and the Docker build.

```bash
npm ci
cp .env.dist .env
npm run dev
```

Open http://localhost:5173. Set `VITE_API_URL` in `.env` to your backend API URL. `API_URL` can be injected
at container startup by setting the `API_URL` environment variable, which overrides `VITE_API_URL`.
The backend must set `FRONTEND_URL` to this frontend's URL so its login callback returns here and allows
credentialed API requests from this origin.

## Run with Docker

From the repository root, build the image and run it:

```bash
docker build -t moira-frontend .
docker run --rm -p 127.0.0.1:8080:80 -e API_URL=http://localhost:9090 moira-frontend
```

Open http://localhost:8080 and set the backend's `FRONTEND_URL` to `http://localhost:8080` or wherever it is hosted.
The example assumes the backend is already reachable from your browser at `http://localhost:9090`.

## Commands

| Task                             | Command                |
| -------------------------------- | ---------------------- |
| Start dev server                 | `npm run dev`          |
| Generate OpenAPI types and SDK   | `npm run api:generate` |
| Check TypeScript                 | `npm run typecheck`    |
| Check ESLint and Prettier        | `npm run lint`         |
| Format files with Prettier       | `npm run format`       |
| Run tests                        | `npm test`             |
| Build the SPA in `build/client/` | `npm run build`        |

To format a single file, run `npx --no-install prettier --write <file>`. The project uses single quotes, omits
semicolons, and sorts Tailwind classes according to `.prettierrc.json`.

OpenAPI types and an SDK are generated from the backend contract. API generation reads `/openapi.json` from
`VITE_API_URL` in the environment or `.env`. The generated client reads its configuration from `app/lib/config.ts` and
does not embed a backend address. To generate from an exported schema file, use
`npm run api:generate -- --input /path/to/openapi.json`.

## Code structure

```text
moira-frontend/
├── app/
│   ├── root.tsx        Application setup and providers
│   ├── routes.ts       URL-to-page mappings
│   ├── routes/         Page components
│   ├── features/       Feature components, hooks, and state (login, unit tree, editor)
│   ├── components/     Shared components
│   │   └── ui/         UI primitives
│   ├── app.css         Global styles and theme tokens
│   ├── hooks/          Shared React hooks
│   │   ├── query/      Server data queries
│   │   └── mutation/   Server data mutations
│   ├── lib/            Client configuration and utilities
│   │   └── api/        Generated backend SDK and API types
│   └── types/          Shared application types
└── tests/              Vitest tests organized like app/
    └── setup.ts        Shared test setup
```
