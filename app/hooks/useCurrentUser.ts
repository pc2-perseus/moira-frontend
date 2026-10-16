import { useSuspenseQuery } from '@tanstack/react-query'
import { meSecurityMeGet, User } from '@/lib/api'

export default function useCurrentUser() {
  return useSuspenseQuery({
    queryKey: ['current-user'],
    queryFn: async (): Promise<User | undefined> =>
      (await meSecurityMeGet()).data,
    retry: false,
  })
}
