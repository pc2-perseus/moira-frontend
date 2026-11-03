import { useQuery } from '@tanstack/react-query'
import { getResearchUnitsForNbsOfUserResearchUnitGet } from '@/lib/api'

export default function useResearchUnits(siteId: number | undefined) {
  return useQuery({
    queryKey: ['research-units', siteId],
    queryFn: async () => {
      const { data } = await getResearchUnitsForNbsOfUserResearchUnitGet({
        query: { nbs_id: siteId! },
        throwOnError: true,
      })

      return data['research-units'].sort(
        (a, b) => a.name.localeCompare(b.name) || a.id - b.id,
      )
    },
    enabled: siteId !== undefined,
  })
}
