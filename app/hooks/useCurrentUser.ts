import axios from 'axios'
import { useQuery } from '@tanstack/react-query'
import { meSecurityMeGet, type User } from '@/lib/api'

export default function useCurrentUser() {
  return useQuery({
    queryKey: ['current-user'],
    queryFn: async (): Promise<User | null> => {
      try {
        const response = await meSecurityMeGet({ throwOnError: true })
        if (!response.data) {
          throw new Error('The current-user response was empty')
        }

        return response.data.user
      } catch (error) {
        if (axios.isAxiosError(error) && error.response?.status === 401) {
          return null
        }
        throw error
      }
    },
    retry: false,
    refetchOnWindowFocus: 'always',
  })
}
