import { useState, type ReactNode } from 'react'
import { QueryClientProvider } from '@tanstack/react-query'
import {
  isRouteErrorResponse,
  Link,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from 'react-router'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { createQueryClient } from '@/lib/query-client'
import './app.css'

export function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  )
}

export function HydrateFallback() {
  return (
    <div className="text-muted-foreground mx-auto max-w-5xl p-8 text-sm">
      Loading application…
    </div>
  )
}

export default function App() {
  const [queryClient] = useState(createQueryClient)
  return (
    <QueryClientProvider client={queryClient}>
      <div className="min-h-screen">
        <header className="mx-auto flex max-w-5xl items-center justify-between px-5 py-5 sm:px-8">
          <Link
            to="/"
            className="focus-visible:outline-ring font-semibold tracking-tight focus-visible:rounded focus-visible:outline-2"
          >
            Moira
          </Link>
          <nav aria-label="Main navigation" className="flex items-center gap-2">
            <Button asChild variant="ghost" size="sm">
              <Link to="/">Home</Link>
            </Button>
            <Button asChild variant="ghost" size="sm">
              <Link to="/api-demo">API demo</Link>
            </Button>
          </nav>
        </header>
        <Separator />
        <main className="mx-auto max-w-5xl px-5 py-12 sm:px-8">
          <Outlet />
        </main>
      </div>
    </QueryClientProvider>
  )
}

export function ErrorBoundary({ error }: { error: unknown }) {
  const title =
    isRouteErrorResponse(error) && error.status === 404
      ? 'Page not found'
      : 'Something went wrong'
  return (
    <main className="mx-auto max-w-xl space-y-4 px-5 py-20">
      <h1 className="text-2xl font-semibold">{title}</h1>
      <p className="text-muted-foreground">Please return home and try again.</p>
      <Button asChild>
        <Link to="/">Go home</Link>
      </Button>
    </main>
  )
}
