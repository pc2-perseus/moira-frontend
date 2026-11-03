import {
  type RouteConfig,
  index,
  layout,
  route,
} from '@react-router/dev/routes'

export default [
  route('login', 'routes/login.tsx'),
  layout('routes/layout.tsx', [
    index('routes/home.tsx'),
    route('site/:id', 'routes/site.tsx'),
    route('org/:id', 'routes/organization.tsx'),
    route('research/:id', 'routes/research.tsx'),
    route('*', 'routes/not-found.tsx'),
  ]),
] satisfies RouteConfig
