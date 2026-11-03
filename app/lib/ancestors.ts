import type { OrgUnitRead } from '@/lib/api'

export function getAncestors(
  parentId: number | null,
  organizations: OrgUnitRead[],
) {
  const ancestors: OrgUnitRead[] = []
  const visited = new Set<number>()
  let id = parentId
  while (id !== null && !visited.has(id)) {
    visited.add(id)
    const parent = organizations.find((unit) => unit.id === id)
    if (!parent) {
      break
    }
    ancestors.unshift(parent)
    id = parent.parent_id
  }

  return ancestors
}
