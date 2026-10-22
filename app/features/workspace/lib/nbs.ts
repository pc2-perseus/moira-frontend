import { createContext } from 'react'
import type { NbsRead, OrgUnitRead, ResearchUnitRead } from '@/lib/api'

type State = {
  units: NbsRead[]
  ancestors: (NbsRead | OrgUnitRead)[]
  selected: NbsRead | OrgUnitRead | ResearchUnitRead | undefined
  selectUnit: (unit: NbsRead | OrgUnitRead | ResearchUnitRead) => void
  isPending: boolean
  error: Error | null
  refetch: () => Promise<unknown>
}

export const NbsContext = createContext<State | null>(null)
