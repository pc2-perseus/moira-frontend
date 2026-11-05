import { useMutation, useQueryClient } from '@tanstack/react-query'
import {
  createContingentContingentPost,
  deleteContingentContingentDelete,
} from '@/lib/api'
import type { Change, Target } from '@/features/contingents/types/contingents'
import { errorMessage } from '@/lib/error'

export default function useContingentMutation(
  siteId: number,
  target: Target,
  onSaved: (change: Change) => void,
) {
  const client = useQueryClient()

  return useMutation({
    meta: {
      successMessage: 'Contingents saved',
      errorMessage: (error) => {
        let message = errorMessage(
          error,
          'Unable to save this contingent. Please try again.',
        )
        if (error instanceof Error && 'allocationLabel' in error) {
          message = String(error.allocationLabel) + ': ' + message
        }

        return (
          message + ' Saved rows are kept; retry to save the remaining changes.'
        )
      },
    },
    mutationKey: ['contingents', siteId, 'save'],
    mutationFn: async (changes: Change[]) => {
      try {
        for (const change of changes) {
          const allocation = {
            ...target,
            nbs_contingent_id: change.field.budget.id,
          }
          try {
            if (change.share === 0) {
              await deleteContingentContingentDelete({
                query: { nbs_id: siteId, ...allocation },
                throwOnError: true,
              })
            } else {
              await createContingentContingentPost({
                query: { nbs_id: siteId },
                body: { ...allocation, relative_share: change.share },
                throwOnError: true,
              })
            }
          } catch (error) {
            if (error instanceof Error) {
              Object.assign(error, {
                allocationLabel: change.field.resource.name,
              })
            }
            throw error
          }
          onSaved(change)
        }
      } finally {
        await client.invalidateQueries({ queryKey: ['contingents', siteId] })
      }
    },
  })
}
