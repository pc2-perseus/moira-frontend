import { useMutation, useQueryClient } from '@tanstack/react-query'
import {
  updateOrgUnitOrgUnitIdPut,
  type OrgUnitRead,
  type OrgUnitRequestModel,
} from '@/lib/api'

export default function useUpdateOrgUnit() {
  const client = useQueryClient()

  return useMutation({
    mutationFn: async ({
      unit,
      body,
    }: {
      unit: OrgUnitRead
      body: OrgUnitRequestModel
    }) => {
      const { data } = await updateOrgUnitOrgUnitIdPut({
        path: { id: unit.id },
        query: { nbs_id: unit.nbs_id },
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
