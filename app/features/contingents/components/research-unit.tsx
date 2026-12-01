import type {
  BetreiberStandortRead,
  ResearchUnitRead,
  OrgUnitRead as OrganizationUnitRead,
} from '@/lib/api'
import Contingents from '@/features/contingents/components'
import Phases from '@/features/contingents/components/phases'

export default function ResearchUnit({
  unit,
  ancestors,
  provider,
}: {
  unit: ResearchUnitRead
  ancestors: OrganizationUnitRead[]
  provider: BetreiberStandortRead
}) {
  return (
    <Contingents siteId={unit.nbs_id} provider={provider}>
      {(data, now) => (
        <Phases
          key={`research-unit:${unit.id}`}
          siteId={unit.nbs_id}
          target={{ research_unit_id: unit.id }}
          parentId={unit.parent_id}
          data={data}
          allocations={data.phases.filter(
            (phase) => phase.research_unit_id === unit.id,
          )}
          ancestors={ancestors}
          now={now}
        />
      )}
    </Contingents>
  )
}
