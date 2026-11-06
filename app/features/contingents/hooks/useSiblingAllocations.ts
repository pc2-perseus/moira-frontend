import type { ContingentRead } from '@/lib/api'
import useOrganizationUnits from '@/hooks/query/useOrganizationUnits'
import useResearchUnits from '@/hooks/query/useResearchUnits'

export default function useSiblingAllocations(
  siteId: number | undefined,
  parentId: number | null,
  allocations: ContingentRead[],
) {
  const organizationUnits = useOrganizationUnits(siteId)
  const researchUnits = useResearchUnits(siteId)
  const isError = organizationUnits.isError || researchUnits.isError
  let data: ContingentRead[] | undefined
  if (
    siteId !== undefined &&
    !isError &&
    organizationUnits.data &&
    researchUnits.data
  ) {
    const organizationIds = new Set(
      organizationUnits.data
        .filter((unit) => unit.parent_id === parentId)
        .map((unit) => unit.id),
    )
    const researchIds = new Set(
      researchUnits.data
        .filter((unit) => unit.parent_id === parentId)
        .map((unit) => unit.id),
    )
    data = allocations.filter((allocation) => {
      if (allocation.org_unit_id !== null) {
        return organizationIds.has(allocation.org_unit_id)
      }

      return (
        allocation.research_unit_id !== null &&
        researchIds.has(allocation.research_unit_id)
      )
    })
  }

  return {
    data,
    isError,
    isFetching: organizationUnits.isFetching || researchUnits.isFetching,
    refetch: () => {
      void organizationUnits.refetch()
      void researchUnits.refetch()
    },
  }
}
