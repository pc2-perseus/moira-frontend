import axios from 'axios'
import {
  useIsMutating,
  useMutation,
  useMutationState,
  useQueryClient,
} from '@tanstack/react-query'
import { createContingentContingentPost } from '@/lib/api'
import { store } from '@/features/workspace/store/contingents'
import useContingentStore from '@/features/workspace/hooks/useContingentStore'
import { isOrganization, key } from '@/features/workspace/lib/units'
import type { Change } from '@/features/workspace/types/contingents'

export default function useContingentMutation(nbsId: number) {
  const queryClient = useQueryClient()
  const generation = useContingentStore((state) => state.generation)
  const mutationKey = ['workspace', 'contingents', nbsId, 'save', generation]
  const pending = useIsMutating({ mutationKey }) > 0
  const states = useMutationState({
    filters: { mutationKey },
    select: (mutation) => ({
      status: mutation.state.status,
      error: mutation.state.error,
    }),
  })
  const mutation = useMutation({
    mutationKey,
    mutationFn: async ({
      changes,
      generation,
    }: {
      changes: Change[]
      generation: number
    }) => {
      const queryKey = ['workspace', 'contingents', nbsId]
      try {
        for (const change of changes) {
          if (store.getState().generation !== generation) {
            break
          }
          const unit = change.node.unit
          try {
            await createContingentContingentPost({
              query: { nbs_id: nbsId },
              body: {
                nbs_contingent_id: change.budget.id,
                relative_share: change.share,
                ...(isOrganization(unit)
                  ? { org_unit_id: unit.id }
                  : { research_unit_id: unit.id }),
              },
              throwOnError: true,
            })
          } catch (error) {
            if (error instanceof Error) {
              Object.assign(error, {
                allocationLabel: unit.name + ' · ' + change.resource.name,
              })
            }
            throw error
          }
          if (store.getState().generation !== generation) {
            break
          }
          store.getState().remove(nbsId, key(unit), change.budget.id)
        }
      } finally {
        if (store.getState().generation === generation) {
          await queryClient.invalidateQueries({ queryKey })
        }
      }
    },
  })
  const latest = states.at(-1)
  const error = latest?.status === 'error' ? latest.error : null
  const detail: unknown = axios.isAxiosError(error)
    ? error.response?.data?.detail
    : undefined
  const label =
    error instanceof Error && 'allocationLabel' in error
      ? String(error.allocationLabel)
      : ''
  const message =
    typeof detail === 'string'
      ? detail
      : 'Unable to save this contingent. Please try again.'
  const errorMessage = error ? (label ? label + ': ' + message : message) : null

  return {
    pending,
    errorMessage,
    save: (changes: Change[]) =>
      mutation.mutate({ changes, generation: store.getState().generation }),
  }
}
