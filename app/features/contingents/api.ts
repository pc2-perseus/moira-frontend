import { apiConfig } from '@/lib/api/config'
import { getDemoWorkspace, type Workspace } from './demo-api'

export async function getWorkspace(): Promise<Workspace> {
  if (apiConfig.useMock) return getDemoWorkspace()
  throw new Error(
    'The Moira API contract is not available yet. Enable mock mode to explore this workspace.',
  )
}
