import type { OrgUnitRead } from '@/lib/api'
import Contingents from '@/features/contingents/components'
import Phases from '@/features/contingents/components/phases'

export default function Organization({
  unit,
  ancestors,
}: {
  unit: OrgUnitRead
  ancestors: OrgUnitRead[]
}) {
  return (
    <Contingents siteId={unit.nbs_id}>
      {(data, now) => (
        <Phases
          siteId={unit.nbs_id}
          target={{ org_unit_id: unit.id }}
          data={data}
          allocations={data.phases.filter(
            (phase) => phase.org_unit_id === unit.id,
          )}
          ancestors={ancestors}
          now={now}
        />
      )}
    </Contingents>
  )
}
