import { useMutation, useQueryClient } from '@tanstack/react-query'
import { setResearchUnitCidResearchUnitIdCidPut } from '@/lib/api'

export default function useUpdateResearchUnitCid() {
  const client = useQueryClient()

  return useMutation({
    meta: { successMessage: 'CID updated' },
    mutationFn: async ({
      unitId,
      providerId,
      cid,
    }: {
      unitId: number
      providerId: number
      cid: string | null
    }) => {
      const { data } = await setResearchUnitCidResearchUnitIdCidPut({
        path: { id: unitId },
        query: { betreiberstandort_id: providerId },
        body: { cid },
        throwOnError: true,
      })

      return data
    },
    onSuccess: (data, { unitId, providerId }) => {
      client.setQueryData(['research-unit-cid', unitId, providerId], data)
    },
  })
}
