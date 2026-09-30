import { useQuery } from '@tanstack/react-query'
import { getSystemStatus } from './api'

export const systemStatusQueryKey = ['system-status'] as const

export function useSystemStatus() {
  return useQuery({ queryKey: systemStatusQueryKey, queryFn: getSystemStatus })
}
