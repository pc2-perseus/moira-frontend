import type { ContingentRead, NbsContingentRead, ResourceRead } from '@/lib/api'
import type { Organization, Site } from '@/features/workspace/types/units'
import type { ResearchUnitRead } from '@/lib/api'

export type Data = {
  resources: ResourceRead[]
  budgets: NbsContingentRead[]
  phases: ContingentRead[]
}

export type Drafts = Record<string, Record<number, string>>
export type Node = {
  unit: Organization | ResearchUnitRead
  ancestors: Organization[]
}
export type Change = {
  node: Node
  budget: NbsContingentRead
  resource: ResourceRead
  previous: number | null
  share: number
  start_date: string
}
export type AllocationRow = {
  id: string
  budget: NbsContingentRead
  resource: ResourceRead
  start_date: string
  end_date: string
  weight: number | null
  value: number | null
  missing?: Organization[]
  input?: {
    unitKey: string
    value: string
    baseline?: string
    required: boolean
  }
}
export type Context = { site: Site; data: Data; drafts: Drafts; now: number }
