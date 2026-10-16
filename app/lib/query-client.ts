import { QueryClient } from '@tanstack/react-query'
import { client } from './api/client.gen'

client.setConfig({
  baseURL: 'http://localhost:9090',
})

export function createQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: { staleTime: 30_000, retry: 1, refetchOnWindowFocus: false },
    },
  })
}
