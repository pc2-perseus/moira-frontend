import { useMatch } from 'react-router'
import type { Node } from '@/features/tree/types/node'

export default function useSelection(): Node | null {
  const site = useMatch('/site/:id')
  const organizationUnit = useMatch('/organization-unit/:id')
  const researchUnit = useMatch('/research-unit/:id')
  const match = site ?? organizationUnit ?? researchUnit
  const id = Number(match?.params.id)
  if (!match || !Number.isSafeInteger(id) || id <= 0) {
    return null
  }
  let type: Node['type'] = 'research-unit'
  if (site) {
    type = 'site'
  } else if (organizationUnit) {
    type = 'organization-unit'
  }

  return { type, id }
}
