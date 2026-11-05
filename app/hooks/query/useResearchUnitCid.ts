import { useQuery } from '@tanstack/react-query'
import { getResearchUnitCidResearchUnitIdCidGet } from '@/lib/api'

export default function useResearchUnitCid(
  unitId: number,
  providerId: number,
  enabled: boolean,
) {
  return useQuery({
    queryKey: ['research-unit-cid', unitId, providerId],
    enabled,
    queryFn: async () => {
      const { data } = await getResearchUnitCidResearchUnitIdCidGet({
        path: { id: unitId },
        query: { betreiberstandort_id: providerId },
        throwOnError: true,
      })

      return data
    },
  })
}
