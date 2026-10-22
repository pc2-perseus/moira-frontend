import { type RouteConfig, index, route } from '@react-router/dev/routes'

export default [
  index('routes/workspace.tsx'),
  route('login', 'routes/login.tsx'),
  route('*', 'routes/not-found.tsx'),
] as RouteConfig
