import { useMutation, useQueryClient } from '@tanstack/react-query'
import { createOrgunitOrgUnitPost, type OrgUnitRequestModel } from '@/lib/api'

export default function useCreateOrgUnit() {
  const client = useQueryClient()

  return useMutation({
    mutationFn: async ({
      siteId,
      body,
    }: {
      siteId: number
      body: OrgUnitRequestModel
    }) => {
      const { data } = await createOrgunitOrgUnitPost({
        query: { nbs_id: siteId },
        body,
        throwOnError: true,
      })

      return data['org-unit']
    },
    onSuccess: async (unit) => {
      client.setQueryData(['org-unit', unit.id], unit)
      await client.invalidateQueries({ queryKey: ['org-units', unit.nbs_id] })
    },
  })
}
