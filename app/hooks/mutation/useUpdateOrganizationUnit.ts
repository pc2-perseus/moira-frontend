import { useMutation, useQueryClient } from '@tanstack/react-query'
import {
  updateOrgUnitOrgUnitIdPut as updateOrganizationUnit,
  type OrgUnitRead as OrganizationUnitRead,
  type OrgUnitRequestModel as OrganizationUnitRequestModel,
} from '@/lib/api'

export default function useUpdateOrganizationUnit() {
  const client = useQueryClient()

  return useMutation({
    meta: { successMessage: 'Organization unit updated' },
    mutationFn: async ({
      unit,
      body,
    }: {
      unit: OrganizationUnitRead
      body: OrganizationUnitRequestModel
    }) => {
      const { data } = await updateOrganizationUnit({
        path: { id: unit.id },
        query: { nbs_id: unit.nbs_id },
        body,
        throwOnError: true,
      })

      return data['org-unit']
    },
    onSuccess: async (unit) => {
      client.setQueryData(['organization-unit', unit.id], unit)
      await client.invalidateQueries({
        queryKey: ['organization-units', unit.nbs_id],
      })
    },
  })
}
