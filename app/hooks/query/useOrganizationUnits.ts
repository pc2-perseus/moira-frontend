import { useQuery } from '@tanstack/react-query'
import { getOrgUnitsForNbsOfUserOrgUnitGet as getOrganizationUnits } from '@/lib/api'

export default function useOrganizationUnits(siteId: number | undefined) {
  return useQuery({
    queryKey: ['organization-units', siteId],
    queryFn: async () => {
      const { data } = await getOrganizationUnits({
        query: { nbs_id: siteId! },
        throwOnError: true,
      })

      return data['org-units'].sort(
        (a, b) => a.name.localeCompare(b.name) || a.id - b.id,
      )
    },
    enabled: siteId !== undefined,
  })
}
