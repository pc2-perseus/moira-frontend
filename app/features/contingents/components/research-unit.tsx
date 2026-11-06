import type {
  ResearchUnitRead,
  OrgUnitRead as OrganizationUnitRead,
} from '@/lib/api'
import Contingents from '@/features/contingents/components'
import Phases from '@/features/contingents/components/phases'
import Cid from '@/features/cid/components'

export default function ResearchUnit({
  unit,
  ancestors,
}: {
  unit: ResearchUnitRead
  ancestors: OrganizationUnitRead[]
}) {
  return (
    <Contingents siteId={unit.nbs_id}>
      {(data, now, provider) => (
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
          actions={
            <Cid
              key={`${unit.id}:${provider.id}`}
              unitId={unit.id}
              provider={provider}
            />
          }
        />
      )}
    </Contingents>
  )
}
