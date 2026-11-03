import { useQuery } from '@tanstack/react-query'
import { getContingentsContingentGet } from '@/lib/api'

export default function useContingents(siteId: number) {
  return useQuery({
    queryKey: ['contingents', siteId],
    queryFn: async () => {
      const { data } = await getContingentsContingentGet({
        query: { nbs_id: siteId },
        throwOnError: true,
      })

      return data.contingents
    },
  })
}
