import axios from 'axios'
import { MutationCache, QueryCache, QueryClient } from '@tanstack/react-query'

export function createQueryClient() {
  function onError(error: unknown) {
    if (axios.isAxiosError(error) && error.response?.status === 401) {
      queryClient.setQueryData(['current-user'], null)
    }
  }
  const queryClient = new QueryClient({
    queryCache: new QueryCache({ onError }),
    mutationCache: new MutationCache({ onError }),
    defaultOptions: {
      queries: { staleTime: 30_000, retry: 1, refetchOnWindowFocus: false },
    },
  })

  return queryClient
}
