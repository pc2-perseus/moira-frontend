import { useQuery } from '@tanstack/react-query'
import { getWorkspace } from './api'

const workspaceKey = ['contingents', 'workspace'] as const

export function useWorkspace() {
  return useQuery({
    queryKey: workspaceKey,
    queryFn: getWorkspace,
    retry: false,
  })
}
