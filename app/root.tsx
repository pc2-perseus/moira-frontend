import { useState } from 'react'
import { QueryClientProvider } from '@tanstack/react-query'
import { Toaster } from 'sonner'
import Auth from '@/components/shell/auth'
import { createQueryClient } from '@/lib/query-client'
import './app.css'

export { default as Layout } from '@/components/shell/layout'
export { default as HydrateFallback } from '@/components/shell/loading'
export { default as ErrorBoundary } from '@/components/shell/boundary'

export default function App() {
  const [queryClient] = useState(createQueryClient)

  return (
    <QueryClientProvider client={queryClient}>
      <Auth />
      <Toaster position="top-center" richColors />
    </QueryClientProvider>
  )
}
