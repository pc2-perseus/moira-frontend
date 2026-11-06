import { useMutation, useQueryClient } from '@tanstack/react-query'
import { setAuthorisedProjectIdNbsIdAuthorisedProjectIdPut as updateAuthorization } from '@/lib/api'

export default function useUpdateAuthorization() {
  const client = useQueryClient()

  return useMutation({
    meta: { successMessage: 'Authorization updated' },
    mutationFn: async ({
      siteId,
      authorization_id,
    }: {
      siteId: number
      authorization_id: string
    }) => {
      const { data } = await updateAuthorization({
        path: { id: siteId },
        body: { authorised_project_id: authorization_id.trim() || null },
        throwOnError: true,
      })

      return data.nbs
    },
    onSuccess: async (site) => {
      client.setQueryData(['site', site.id], site)
      await client.invalidateQueries({ queryKey: ['sites'] })
    },
  })
}
