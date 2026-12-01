import { useMutation, useQueryClient } from '@tanstack/react-query'
import {
  createOrgunitOrgUnitPost as createOrganizationUnit,
  type OrgUnitRequestModel as OrganizationUnitRequestModel,
} from '@/lib/api'

export default function useCreateOrganizationUnit() {
  const client = useQueryClient()

  return useMutation({
    meta: { successMessage: 'Organization unit created' },
    mutationFn: async ({
      siteId,
      body,
    }: {
      siteId: number
      body: OrganizationUnitRequestModel
    }) => {
      const { data } = await createOrganizationUnit({
        query: { nbs_id: siteId },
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
