import type { ContingentRead, NbsContingentRead, ResourceRead } from '@/lib/api'
import type { OrgUnitRead as OrganizationUnitRead } from '@/lib/api'

export type Data = {
  resources: ResourceRead[]
  budgets: NbsContingentRead[]
  phases: ContingentRead[]
}

export type AllocationRow = {
  budget: NbsContingentRead
  resource: ResourceRead
  duplicate: boolean
  weight: number
  // Display amount: base units per year for cumulative resources, base units for snapshots.
  value: number
  // Percentage of the immediate parent's allocation, unavailable until siblings load.
  percentage?: number
  missing?: OrganizationUnitRead[]
}

export type AllocationPhase = Pick<
  ContingentRead,
  'start_date' | 'end_date'
> & {
  rows: AllocationRow[]
}

export type AllocationField = Pick<
  AllocationRow,
  'budget' | 'resource' | 'duplicate' | 'weight'
> & { start_date: string | null }

export type Change = {
  field: AllocationField
  share: number
}

export type Target =
  | { org_unit_id: number; research_unit_id?: never }
  | { research_unit_id: number; org_unit_id?: never }
