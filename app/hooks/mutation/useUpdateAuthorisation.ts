import { useMutation, useQueryClient } from '@tanstack/react-query'
import { setAuthorisedProjectIdNbsIdAuthorisedProjectIdPut as updateAuthorisation } from '@/lib/api'

export default function useUpdateAuthorisation() {
  const client = useQueryClient()

  return useMutation({
    meta: { successMessage: 'Authorisation updated' },
    mutationFn: async ({
      siteId,
      authorisation_id,
    }: {
      siteId: number
      authorisation_id: string
    }) => {
      const { data } = await updateAuthorisation({
        path: { id: siteId },
        body: { authorised_project_id: authorisation_id.trim() || null },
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
