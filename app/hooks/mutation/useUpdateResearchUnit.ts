import { useMutation, useQueryClient } from '@tanstack/react-query'
import {
  updateResearchUnitResearchUnitIdPut,
  type ResearchUnitRead,
  type ResearchUnitRequestModel,
} from '@/lib/api'

export default function useUpdateResearchUnit() {
  const client = useQueryClient()

  return useMutation({
    meta: { successMessage: 'Research unit updated' },
    mutationFn: async ({
      unit,
      body,
    }: {
      unit: ResearchUnitRead
      body: ResearchUnitRequestModel
    }) => {
      const { data } = await updateResearchUnitResearchUnitIdPut({
        path: { id: unit.id },
        query: { nbs_id: unit.nbs_id },
        body,
        throwOnError: true,
      })

      return data['research-unit']
    },
    onSuccess: async (unit) => {
      client.setQueryData(['research-unit', unit.id], unit)
      await client.invalidateQueries({
        queryKey: ['research-units', unit.nbs_id],
      })
    },
  })
}
