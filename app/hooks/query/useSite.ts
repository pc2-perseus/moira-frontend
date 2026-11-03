import { useQuery } from '@tanstack/react-query'
import { getNbsNbsIdGet } from '@/lib/api'

export default function useSite(id: number | undefined) {
  return useQuery({
    queryKey: ['site', id],
    queryFn: async () => {
      const { data } = await getNbsNbsIdGet({
        path: { id: id! },
        throwOnError: true,
      })

      return data['nbs']
    },
    enabled: id !== undefined,
  })
}
