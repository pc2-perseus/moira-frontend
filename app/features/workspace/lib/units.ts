import type { NbsRead, OrgUnitRead, ResearchUnitRead } from '@/lib/api'

export function isSite(
  unit: NbsRead | OrgUnitRead | ResearchUnitRead,
): unit is NbsRead {
  return 'betreiberstandorte' in unit
}

export function isOrganization(
  unit: NbsRead | OrgUnitRead | ResearchUnitRead,
): unit is OrgUnitRead {
  return 'research_units' in unit
}

export function key(unit: NbsRead | OrgUnitRead | ResearchUnitRead) {
  const kind = isSite(unit)
    ? 'site'
    : isOrganization(unit)
      ? 'organization'
      : 'research'
  return `${kind}:${unit.id}`
}

export function children(
  unit: NbsRead | OrgUnitRead | ResearchUnitRead,
): (OrgUnitRead | ResearchUnitRead)[] {
  if (isSite(unit)) return unit.org_units
  if (isOrganization(unit)) return [...unit.org_units, ...unit.research_units]
  return []
}
