import { useQuery } from '@tanstack/react-query'
import { getOrgUnitOrgUnitIdGet as getOrganizationUnit } from '@/lib/api'

export default function useOrganizationUnit(id: number | undefined) {
  return useQuery({
    queryKey: ['organization-unit', id],
    queryFn: async () => {
      const { data } = await getOrganizationUnit({
        path: { id: id! },
        throwOnError: true,
      })

      return data['org-unit']
    },
    enabled: id !== undefined,
  })
}
