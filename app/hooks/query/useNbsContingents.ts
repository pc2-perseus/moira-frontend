import { useQuery } from '@tanstack/react-query'
import { getNbsContingentsNbsContingentGet } from '@/lib/api'

export default function useNbsContingents(siteId: number) {
  return useQuery({
    queryKey: ['nbs-contingents', siteId],
    queryFn: async () => {
      const { data } = await getNbsContingentsNbsContingentGet({
        query: { nbs_id: siteId },
        throwOnError: true,
      })

      return data.nbs_contingents
    },
  })
}
