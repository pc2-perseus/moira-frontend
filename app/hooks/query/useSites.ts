import { useQuery } from '@tanstack/react-query'
import { getNbsGet } from '@/lib/api'

export default function useSites() {
  return useQuery({
    queryKey: ['sites'],
    queryFn: async () => {
      const { data } = await getNbsGet({ throwOnError: true })

      return data.nbs.sort(
        (a, b) => a.name.localeCompare(b.name) || a.id - b.id,
      )
    },
  })
}
