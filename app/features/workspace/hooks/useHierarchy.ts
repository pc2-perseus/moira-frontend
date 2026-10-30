import { useQuery } from '@tanstack/react-query'
import {
  getBetreiberstandorteGet,
  getNbsGet,
  getOrgUnitsForNbsOfUserOrgUnitGet,
  getResearchUnitsForNbsOfUserResearchUnitGet,
} from '@/lib/api'
import type {
  BetreiberStandortRead,
  NbsRead,
  OrgUnitRead,
  ResearchUnitRead,
} from '@/lib/api'
import type { Organization, Site } from '@/features/workspace/types/units'

function compare(
  left: { name: string; id: number },
  right: { name: string; id: number },
) {
  return (
    left.name.toLowerCase().localeCompare(right.name.toLowerCase()) ||
    left.id - right.id
  )
}

function buildSite(
  site: NbsRead,
  organizations: OrgUnitRead[],
  research: ResearchUnitRead[],
  providers: BetreiberStandortRead[],
): Site {
  const root: Site = {
    ...site,
    org_units: [],
    research_units: [],
    betreiberstandorte: [...providers].sort(compare),
  }
  const records = new Map(organizations.map((org) => [org.id, org]))
  const nodes = new Map<number, Organization>(
    organizations.map((org) => [
      org.id,
      { ...org, org_units: [], research_units: [] },
    ]),
  )

  for (const org of organizations) {
    const parent =
      org.parent_id === null ? undefined : records.get(org.parent_id)
    let target =
      parent && parent.nbs_id === org.nbs_id ? nodes.get(parent.id)! : root
    const visited = new Set([org.id])
    let ancestor = parent
    while (ancestor && ancestor.nbs_id === org.nbs_id) {
      if (visited.has(ancestor.id)) {
        target = root
        break
      }
      visited.add(ancestor.id)
      ancestor =
        ancestor.parent_id === null
          ? undefined
          : records.get(ancestor.parent_id)
    }
    target.org_units.push(nodes.get(org.id)!)
  }

  for (const unit of research) {
    if (unit.parent_id === null) {
      root.research_units.push({ ...unit })
      continue
    }
    const parent = nodes.get(unit.parent_id)
    if (!parent || parent.nbs_id !== unit.nbs_id) {
      throw new Error(`Research unit ${unit.id} requires a parent in its NBS`)
    }
    parent.research_units.push({ ...unit })
  }
  root.org_units.sort(compare)
  root.research_units.sort(compare)
  for (const org of nodes.values()) {
    org.org_units.sort(compare)
    org.research_units.sort(compare)
  }

  return root
}

export default function useHierarchy() {
  return useQuery({
    queryKey: ['workspace', 'nbs'],
    queryFn: async () => {
      const { data } = await getNbsGet({ throwOnError: true })
      const sites = await Promise.all(
        data.nbs.map(async (site) => {
          const options = {
            query: { nbs_id: site.id },
            throwOnError: true,
          } as const
          const [orgs, research, providers] = await Promise.all([
            getOrgUnitsForNbsOfUserOrgUnitGet(options),
            getResearchUnitsForNbsOfUserResearchUnitGet(options),
            getBetreiberstandorteGet(options),
          ])

          return buildSite(
            site,
            orgs.data['org-units'],
            research.data['research-units'],
            providers.data.betreiberstandorte,
          )
        }),
      )

      return sites.sort(compare)
    },
    retry: false,
  })
}
