import { useQuery } from '@tanstack/react-query'
import { getOrgUnitsForNbsOfUserOrgUnitGet } from '@/lib/api'

export default function useOrgUnits(siteId: number | undefined) {
  return useQuery({
    queryKey: ['org-units', siteId],
    queryFn: async () => {
      const { data } = await getOrgUnitsForNbsOfUserOrgUnitGet({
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
