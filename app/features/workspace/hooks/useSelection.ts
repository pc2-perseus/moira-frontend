import { useMemo } from 'react'
import type { NbsRead, OrgUnitRead, ResearchUnitRead } from '@/lib/api'
import {
  children,
  key,
  isSite,
  isOrganization,
} from '@/features/workspace/lib/units'

export default function useSelection(
  sites: NbsRead[],
  selection: string | null,
) {
  return useMemo(() => {
    function find(
      unit: NbsRead | OrgUnitRead | ResearchUnitRead,
      ancestors: (NbsRead | OrgUnitRead)[],
    ):
      | {
          selected: NbsRead | OrgUnitRead | ResearchUnitRead
          ancestors: (NbsRead | OrgUnitRead)[]
        }
      | undefined {
      if (key(unit) === selection) return { selected: unit, ancestors }
      if (isSite(unit) || isOrganization(unit)) {
        for (const child of children(unit)) {
          const path = find(child, [...ancestors, unit])
          if (path) return path
        }
      }
    }

    return selection
      ? (sites.map((site) => find(site, [])).find(Boolean) ?? {
          selected: undefined,
          ancestors: [],
        })
      : { selected: sites[0], ancestors: [] }
  }, [sites, selection])
}
