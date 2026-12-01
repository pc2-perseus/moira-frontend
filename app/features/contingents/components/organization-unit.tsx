import type {
  BetreiberStandortRead,
  OrgUnitRead as OrganizationUnitRead,
} from '@/lib/api'
import Contingents from '@/features/contingents/components'
import Phases from '@/features/contingents/components/phases'

export default function OrganizationUnit({
  unit,
  ancestors,
  provider,
}: {
  unit: OrganizationUnitRead
  ancestors: OrganizationUnitRead[]
  provider: BetreiberStandortRead
}) {
  return (
    <Contingents siteId={unit.nbs_id} provider={provider}>
      {(data, now) => (
        <Phases
          key={`organization-unit:${unit.id}`}
          siteId={unit.nbs_id}
          target={{ org_unit_id: unit.id }}
          parentId={unit.parent_id}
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
