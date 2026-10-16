import { Suspense, useState, type ReactNode, useEffect } from 'react'
import { QueryClientProvider } from '@tanstack/react-query'
import {
  Link,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  useNavigate,
} from 'react-router'
import { useIsLoggedIn } from '@/hooks/useIsLoggedIn.ts'
import { createQueryClient } from '@/lib/query-client'
import './app.css'
import axios from 'axios'
import { client } from '@/lib/api/client.gen.ts'
import { Button } from '@/components/ui/button.tsx'

export function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>Moira</title>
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
  return <LoadingScreen />
}

export default function App() {
  const [queryClient] = useState(createQueryClient)
  return (
    <QueryClientProvider client={queryClient}>
      <Suspense fallback={<LoadingScreen />}>
        <AuthenticationGate />
      </Suspense>
    </QueryClientProvider>
  )
}

function AuthenticationGate() {
  const loggedIn = useIsLoggedIn()
  if (!loggedIn) {
    return <p>You are not logged in</p>
  }

  return (
    <main className="min-h-screen">
      <Outlet />
    </main>
  )
}

function LoadingScreen() {
  return (
    <main
      role="status"
      aria-label="Loading"
      className="grid min-h-screen place-items-center"
    >
      <span className="size-8 animate-spin rounded-full border-2 border-current border-r-transparent" />
    </main>
  )
}

export function ErrorBoundary({ error }: { error: unknown }) {
  const navigate = useNavigate()

  useEffect(() => {
    if (!axios.isAxiosError(error)) {
      return
    }
    if (error.status !== 401) {
      return
    }

    // window.location.replace('http://localhost:9090/security/login')
  }, [error, navigate])

  return (
    <main className="mx-auto max-w-xl space-y-4 px-5 py-20">
      <h1 className="text-2xl font-semibold">Something went wrong</h1>
      <p className="text-muted-foreground">Please return home and try again.</p>
      <Button render={<Link to="/" />}>Go home</Button>
    </main>
  )
}
