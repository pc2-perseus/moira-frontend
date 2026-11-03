import { useMutation, useQueryClient } from '@tanstack/react-query'
import { deleteOrgUnitOrgUnitIdDelete, type OrgUnitRead } from '@/lib/api'

export default function useDeleteOrgUnit() {
  const client = useQueryClient()

  return useMutation({
    mutationFn: async (unit: OrgUnitRead) => {
      await deleteOrgUnitOrgUnitIdDelete({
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
            (query.queryKey[0] === 'org-unit' ||
              query.queryKey[0] === 'research-unit') &&
            record?.nbs_id === unit.nbs_id
          )
        },
      })
      await Promise.all([
        client.invalidateQueries({ queryKey: ['org-units', unit.nbs_id] }),
        client.invalidateQueries({ queryKey: ['research-units', unit.nbs_id] }),
        client.invalidateQueries({ queryKey: ['contingents', unit.nbs_id] }),
      ])
    },
  })
}
