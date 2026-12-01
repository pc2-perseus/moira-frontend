import { useQuery } from '@tanstack/react-query'
import { getResearchUnitResearchUnitIdGet } from '@/lib/api'

export default function useResearchUnit(id: number | undefined) {
  return useQuery({
    queryKey: ['research-unit', id],
    queryFn: async () => {
      const { data } = await getResearchUnitResearchUnitIdGet({
        path: { id: id! },
        throwOnError: true,
      })

      return data['research-unit']
    },
    enabled: id !== undefined,
  })
}
