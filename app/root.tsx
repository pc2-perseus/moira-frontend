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
        <script
          dangerouslySetInnerHTML={{
            __html: 'window.env = { VITE_API_URL: "$VITE_API_URL" };',
          }}
        />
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
    <div className="text-muted-foreground w-full p-8 text-sm">
      Loading application…
    </div>
  )
}

export default function App() {
  const [queryClient] = useState(createQueryClient)
  return (
    <QueryClientProvider client={queryClient}>
      <main className="min-h-screen">
        <Outlet />
      </main>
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
      <Button render={<Link to="/" />}>Go home</Button>
    </main>
  )
}
