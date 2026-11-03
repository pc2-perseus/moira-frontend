import { useQuery } from '@tanstack/react-query'
import { getOrgUnitOrgUnitIdGet } from '@/lib/api'

export default function useOrgUnit(id: number | undefined) {
  return useQuery({
    queryKey: ['org-unit', id],
    queryFn: async () => {
      const { data } = await getOrgUnitOrgUnitIdGet({
        path: { id: id! },
        throwOnError: true,
      })

      return data['org-unit']
    },
    enabled: id !== undefined,
  })
}
