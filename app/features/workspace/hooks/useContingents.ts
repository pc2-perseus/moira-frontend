import { useQuery } from '@tanstack/react-query'
import {
  getContingentsContingentGet,
  getNbsContingentsNbsContingentGet,
  getResourcesResourceGet,
} from '@/lib/api'

export default function useContingents(nbsId: number) {
  return useQuery({
    queryKey: ['workspace', 'contingents', nbsId],
    queryFn: async () => {
      const options = { query: { nbs_id: nbsId }, throwOnError: true } as const
      const [resources, budgets, phases] = await Promise.all([
        getResourcesResourceGet(options),
        getNbsContingentsNbsContingentGet(options),
        getContingentsContingentGet(options),
      ])

      return {
        resources: resources.data.resources,
        budgets: budgets.data.nbs_contingents,
        phases: phases.data.contingents,
      }
    },
  })
}
