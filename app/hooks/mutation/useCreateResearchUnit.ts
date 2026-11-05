import { useMutation, useQueryClient } from '@tanstack/react-query'
import {
  createResearchUnitResearchUnitPost,
  type ResearchUnitRequestModel,
} from '@/lib/api'

export default function useCreateResearchUnit() {
  const client = useQueryClient()

  return useMutation({
    meta: { successMessage: 'Research unit created' },
    mutationFn: async ({
      siteId,
      body,
    }: {
      siteId: number
      body: ResearchUnitRequestModel
    }) => {
      const { data } = await createResearchUnitResearchUnitPost({
        query: { nbs_id: siteId },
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
