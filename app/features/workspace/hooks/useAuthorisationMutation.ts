import axios from 'axios'
import { useEffect, useRef } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { setAuthorisedProjectIdNbsIdAuthorisedProjectIdPut } from '@/lib/api'
import type { Site } from '@/features/workspace/types/units'
import useEditorStore from '@/features/workspace/hooks/useEditorStore'

export default function useAuthorisationMutation(site: Site) {
  const queryClient = useQueryClient()
  const setEditor = useEditorStore((state) => state.setEditor)
  const mounted = useRef(false)
  useEffect(() => {
    mounted.current = true

    return () => {
      mounted.current = false
    }
  }, [])
  const mutation = useMutation({
    mutationFn: (authorisationId: string) =>
      setAuthorisedProjectIdNbsIdAuthorisedProjectIdPut({
        path: { id: site.id },
        // The backend calls the authorisation ID "authorised_project_id".
        body: { authorised_project_id: authorisationId.trim() || null },
        throwOnError: true,
      }),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['workspace', 'nbs'] })
      if (mounted.current) {
        setEditor(null)
      }
    },
  })
  const detail: unknown = axios.isAxiosError(mutation.error)
    ? mutation.error.response?.data?.detail
    : undefined
  const errorMessage =
    typeof detail === 'string'
      ? detail
      : 'Unable to complete this change. Please try again.'

  return { ...mutation, errorMessage }
}
