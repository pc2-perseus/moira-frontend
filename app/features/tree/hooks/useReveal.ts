import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router'
import useSelection from '@/features/tree/hooks/useSelection'
import useCollapseStore from '@/features/tree/hooks/useCollapseStore'
import { getAncestors } from '@/lib/ancestors'
import type { OrgUnitRead, ResearchUnitRead } from '@/lib/api'

export default function useReveal(
  siteId: number,
  organizations: OrgUnitRead[] | undefined,
  research: ResearchUnitRead[] | undefined,
) {
  const selection = useSelection()
  const { pathname } = useLocation()
  const revealed = useRef<string | null>(null)
  const reveal = useCollapseStore((state) => state.reveal)
  useEffect(() => {
    if (!selection) {
      revealed.current = null

      return
    }
    if (revealed.current === pathname) {
      return
    }
    const records = selection.type === 'organization' ? organizations : research
    const unit = records?.find((record) => record.id === selection.id)
    if (selection.type === 'site') {
      if (selection.id !== siteId) {
        revealed.current = null

        return
      }
      reveal(['site:' + siteId])
    } else {
      if (!unit || !organizations) {
        revealed.current = null

        return
      }
      reveal([
        'site:' + siteId,
        ...getAncestors(unit.parent_id, organizations).map(
          (ancestor) => 'organization:' + ancestor.id,
        ),
      ])
    }
    revealed.current = pathname
  }, [selection, pathname, siteId, organizations, research, reveal])
}
