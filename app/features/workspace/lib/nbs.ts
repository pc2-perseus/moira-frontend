import { createContext } from 'react'
import type {
  Site as SiteNode,
  Organization as OrganizationNode,
} from '@/features/workspace/lib/units'
import type { ResearchUnitRead } from '@/lib/api'

type State = {
  units: SiteNode[]
  ancestors: (SiteNode | OrganizationNode)[]
  selected: SiteNode | OrganizationNode | ResearchUnitRead | undefined
  selectUnit: (unit: SiteNode | OrganizationNode | ResearchUnitRead) => void
  isPending: boolean
  error: Error | null
  refetch: () => Promise<unknown>
}

export const NbsContext = createContext<State | null>(null)
