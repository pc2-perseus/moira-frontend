import { useMatch } from 'react-router'
import type { Node } from '@/features/tree/types/node'

export default function useSelection(): Node | null {
  const site = useMatch('/site/:id')
  const organization = useMatch('/org/:id')
  const research = useMatch('/research/:id')
  const match = site ?? organization ?? research
  const id = Number(match?.params.id)
  if (!match || !Number.isSafeInteger(id) || id <= 0) {
    return null
  }
  let type: Node['type'] = 'research'
  if (site) {
    type = 'site'
  } else if (organization) {
    type = 'organization'
  }

  return { type, id }
}
