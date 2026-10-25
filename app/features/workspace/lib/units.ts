import type {
  BetreiberStandortRead,
  NbsRead,
  OrgUnitRead,
  ResearchUnitRead,
} from '@/lib/api'

export type Site = NbsRead & {
  org_units: Organization[]
  betreiberstandorte: BetreiberStandortRead[]
}

export type Organization = OrgUnitRead & {
  org_units: Organization[]
  research_units: ResearchUnitRead[]
}

export type Unit = Site | Organization | ResearchUnitRead

export function isSite(unit: Unit): unit is Site {
  return 'betreiberstandorte' in unit
}

export function isOrganization(unit: Unit): unit is Organization {
  return 'research_units' in unit
}

export function key(unit: Unit) {
  const kind = isSite(unit)
    ? 'site'
    : isOrganization(unit)
      ? 'organization'
      : 'research'
  return `${kind}:${unit.id}`
}

export function children(unit: Unit): (Organization | ResearchUnitRead)[] {
  if (isSite(unit)) return unit.org_units
  if (isOrganization(unit)) return [...unit.org_units, ...unit.research_units]
  return []
}
