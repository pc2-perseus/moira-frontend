import type { OrgUnitRead as OrganizationUnitRead } from '@/lib/api'

export function getAncestors(
  parentId: number | null,
  organizationUnits: OrganizationUnitRead[],
) {
  const ancestors: OrganizationUnitRead[] = []
  const visited = new Set<number>()
  let id = parentId
  while (id !== null && !visited.has(id)) {
    visited.add(id)
    const parent = organizationUnits.find((unit) => unit.id === id)
    if (!parent) {
      break
    }
    ancestors.unshift(parent)
    id = parent.parent_id
  }

  return ancestors
}
