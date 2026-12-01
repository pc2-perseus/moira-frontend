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
    route('organization-unit/:id', 'routes/organization-unit.tsx'),
    route('research-unit/:id', 'routes/research-unit.tsx'),
    route('*', 'routes/not-found.tsx'),
  ]),
] satisfies RouteConfig
