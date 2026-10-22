import axios from 'axios'
import { QueryCache, QueryClient } from '@tanstack/react-query'

export function createQueryClient() {
  const queryClient = new QueryClient({
    queryCache: new QueryCache({
      onError: (error) => {
        if (axios.isAxiosError(error) && error.response?.status === 401) {
          queryClient.setQueryData(['current-user'], null)
        }
      },
    }),
    defaultOptions: {
      queries: { staleTime: 30_000, retry: 1, refetchOnWindowFocus: false },
    },
  })
  return queryClient
}
