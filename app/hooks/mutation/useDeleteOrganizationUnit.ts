import { useMutation, useQueryClient } from '@tanstack/react-query'
import {
  deleteOrgUnitOrgUnitIdDelete as deleteOrganizationUnit,
  type OrgUnitRead as OrganizationUnitRead,
} from '@/lib/api'

export default function useDeleteOrganizationUnit() {
  const client = useQueryClient()

  return useMutation({
    meta: { successMessage: 'Organization unit deleted' },
    mutationFn: async (unit: OrganizationUnitRead) => {
      await deleteOrganizationUnit({
        path: { id: unit.id },
        query: { nbs_id: unit.nbs_id },
        throwOnError: true,
      })
    },
    onSuccess: async (_data, unit) => {
      client.removeQueries({
        predicate: (query) => {
          const record = query.state.data as { nbs_id?: number } | undefined

          return (
            (query.queryKey[0] === 'organization-unit' ||
              query.queryKey[0] === 'research-unit') &&
            record?.nbs_id === unit.nbs_id
          )
        },
      })
      await Promise.all([
        client.invalidateQueries({
          queryKey: ['organization-units', unit.nbs_id],
        }),
        client.invalidateQueries({ queryKey: ['research-units', unit.nbs_id] }),
        client.invalidateQueries({ queryKey: ['contingents', unit.nbs_id] }),
      ])
    },
  })
}
