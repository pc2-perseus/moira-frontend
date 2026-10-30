import type { Site, Organization, Unit } from '@/features/workspace/types/units'
import type { ResearchUnitRead } from '@/lib/api'

export const isSite = (unit: Unit): unit is Site => 'betreiberstandorte' in unit
export const isOrganization = (unit: Unit): unit is Organization =>
  'org_units' in unit && !isSite(unit)

export function key(unit: Unit) {
  if (isSite(unit)) {
    return `site:${unit.id}`
  }
  if (isOrganization(unit)) {
    return `organization:${unit.id}`
  }

  return `research:${unit.id}`
}

export function children(unit: Unit): (Organization | ResearchUnitRead)[] {
  if (isSite(unit) || isOrganization(unit)) {
    return [...unit.org_units, ...unit.research_units]
  }

  return []
}
