import type { ResearchUnitRead, OrgUnitRead } from '@/lib/api'
import Contingents from '@/features/contingents/components'
import Phases from '@/features/contingents/components/phases'

export default function Research({
  unit,
  ancestors,
}: {
  unit: ResearchUnitRead
  ancestors: OrgUnitRead[]
}) {
  return (
    <Contingents siteId={unit.nbs_id}>
      {(data, now) => (
        <Phases
          siteId={unit.nbs_id}
          target={{ research_unit_id: unit.id }}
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
