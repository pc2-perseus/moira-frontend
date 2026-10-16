import useCurrentUser from '@/hooks/useCurrentUser.ts'

export function useIsLoggedIn(): boolean {
  return Boolean(useCurrentUser())
}
