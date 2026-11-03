import { useQuery } from '@tanstack/react-query'
import { getResourcesResourceGet } from '@/lib/api'

export default function useResources(siteId: number) {
  return useQuery({
    queryKey: ['resources', siteId],
    queryFn: async () => {
      const { data } = await getResourcesResourceGet({
        query: { nbs_id: siteId },
        throwOnError: true,
      })

      return data.resources
    },
  })
}
