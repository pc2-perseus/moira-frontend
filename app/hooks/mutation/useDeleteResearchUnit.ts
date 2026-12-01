import { useMutation, useQueryClient } from '@tanstack/react-query'
import {
  deleteResearchUnitResearchUnitIdDelete,
  type ResearchUnitRead,
} from '@/lib/api'

export default function useDeleteResearchUnit() {
  const client = useQueryClient()

  return useMutation({
    meta: { successMessage: 'Research unit deleted' },
    mutationFn: async (unit: ResearchUnitRead) => {
      await deleteResearchUnitResearchUnitIdDelete({
        path: { id: unit.id },
        query: { nbs_id: unit.nbs_id },
        throwOnError: true,
      })
    },
    onSuccess: async (_data, unit) => {
      client.removeQueries({
        queryKey: ['research-unit', unit.id],
        exact: true,
      })
      await Promise.all([
        client.invalidateQueries({ queryKey: ['research-units', unit.nbs_id] }),
        client.invalidateQueries({ queryKey: ['contingents', unit.nbs_id] }),
      ])
    },
  })
}
