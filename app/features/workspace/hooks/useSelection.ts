import { useMemo } from 'react'
import type {
  Site as SiteNode,
  Organization as OrganizationNode,
} from '@/features/workspace/lib/units'
import type { ResearchUnitRead } from '@/lib/api'
import {
  children,
  key,
  isSite,
  isOrganization,
} from '@/features/workspace/lib/units'

export default function useSelection(
  sites: SiteNode[],
  selection: string | null,
) {
  return useMemo(() => {
    function find(
      unit: SiteNode | OrganizationNode | ResearchUnitRead,
      ancestors: (SiteNode | OrganizationNode)[],
    ):
      | {
          selected: SiteNode | OrganizationNode | ResearchUnitRead
          ancestors: (SiteNode | OrganizationNode)[]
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
