import { useQuery } from '@tanstack/react-query'
import { getBetreiberstandorteGet } from '@/lib/api'

export default function useProviders(siteId: number | undefined) {
  return useQuery({
    queryKey: ['providers', siteId],
    queryFn: async () => {
      const { data } = await getBetreiberstandorteGet({
        query: { nbs_id: siteId! },
        throwOnError: true,
      })

      return data['betreiberstandorte'].sort(
        (a, b) => a.name.localeCompare(b.name) || a.id - b.id,
      )
    },
    enabled: siteId !== undefined,
  })
}
