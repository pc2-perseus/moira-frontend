import axios from 'axios'
import { MutationCache, QueryCache, QueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { errorMessage } from '@/lib/error'

export function createQueryClient() {
  function onError(error: unknown) {
    if (axios.isAxiosError(error) && error.response?.status === 401) {
      queryClient.setQueryData(['me'], null)
    }
  }
  const queryClient = new QueryClient({
    queryCache: new QueryCache({ onError }),
    mutationCache: new MutationCache({
      onError: (error, _variables, _context, mutation) => {
        onError(error)
        toast.error(mutation.meta?.errorMessage?.(error) ?? errorMessage(error))
      },
      onSuccess: (_data, _variables, _context, mutation) => {
        toast.success(mutation.meta?.successMessage ?? 'Changes saved')
      },
    }),
    defaultOptions: {
      queries: { staleTime: 30_000, retry: 1, refetchOnWindowFocus: false },
    },
  })

  return queryClient
}
