import axios from 'axios'
import { useEffect, useRef } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import {
  createOrgunitOrgUnitPost,
  createResearchUnitResearchUnitPost,
  updateOrgUnitOrgUnitIdPut,
  updateResearchUnitResearchUnitIdPut,
  deleteOrgUnitOrgUnitIdDelete,
  deleteResearchUnitResearchUnitIdDelete,
} from '@/lib/api'
import type { OrgUnitRequestModel } from '@/lib/api'
import type { Editor } from '@/features/workspace/store/editor'
import { isSite, isOrganization, key } from '@/features/workspace/lib/units'
import type { Site } from '@/features/workspace/types/units'
import useSelectStore from '@/features/workspace/hooks/useSelectStore'
import useEditorStore from '@/features/workspace/hooks/useEditorStore'
import useFilterStore from '@/features/workspace/hooks/useFilterStore'
import useCollapseStore from '@/features/workspace/hooks/useCollapseStore'
import { store as contingentStore } from '@/features/workspace/store/contingents'
import { indexUnits } from '@/features/workspace/lib/allocations'

export type Values = Pick<OrgUnitRequestModel, 'name' | 'short_code'> & {
  kind: 'organization' | 'research'
}

export default function useUnitMutation(action: Editor) {
  const nbsId = isSite(action.parent) ? action.parent.id : action.parent.nbs_id
  const queryClient = useQueryClient()
  const selectKey = useSelectStore((state) => state.selectKey)
  const getSelection = useSelectStore((state) => state.getSelection)
  const setEditor = useEditorStore((state) => state.setEditor)
  const setFilter = useFilterStore((state) => state.setFilter)
  const revealUnit = useCollapseStore((state) => state.revealUnit)
  const mounted = useRef(false)
  useEffect(() => {
    mounted.current = true

    return () => {
      mounted.current = false
    }
  }, [])
  const mutation = useMutation({
    mutationFn: async (values: Values | undefined) => {
      const options = { query: { nbs_id: nbsId }, throwOnError: true } as const
      const organization =
        action.mode === 'create'
          ? values!.kind === 'organization'
          : isOrganization(action.unit)

      if (action.mode === 'delete') {
        const request = { ...options, path: { id: action.unit.id } }
        if (organization) await deleteOrgUnitOrgUnitIdDelete(request)
        else await deleteResearchUnitResearchUnitIdDelete(request)

        return key(action.parent)
      }

      const body = {
        name: values!.name.trim(),
        short_code: values!.short_code.trim(),
        parent_id:
          action.mode === 'edit'
            ? action.unit.parent_id
            : isSite(action.parent)
              ? null
              : action.parent.id,
      }
      if (organization) {
        const { data } =
          action.mode === 'create'
            ? await createOrgunitOrgUnitPost({ ...options, body })
            : await updateOrgUnitOrgUnitIdPut({
                ...options,
                path: { id: action.unit.id },
                body,
              })

        return `organization:${data['org-unit'].id}`
      }
      const { data } =
        action.mode === 'create'
          ? await createResearchUnitResearchUnitPost({ ...options, body })
          : await updateResearchUnitResearchUnitIdPut({
              ...options,
              path: { id: action.unit.id },
              body,
            })

      return `research:${data['research-unit'].id}`
    },
    onSuccess: async (selection) => {
      if (action.mode === 'delete') {
        await queryClient.invalidateQueries({
          queryKey: ['workspace', 'contingents', nbsId],
        })
      }
      await queryClient.invalidateQueries({ queryKey: ['workspace', 'nbs'] })
      if (!mounted.current) {
        return
      }
      if (action.mode === 'delete') {
        const sites =
          queryClient.getQueryData<Site[]>(['workspace', 'nbs']) ?? []
        const site = sites.find((site) => site.id === nbsId)
        if (site) {
          contingentStore
            .getState()
            .prune(nbsId, new Set(indexUnits(site).keys()))
        }
      }
      if (action.mode === 'create') {
        const units =
          queryClient.getQueryData<Site[]>(['workspace', 'nbs']) ?? []
        const { ancestors } = getSelection(units, key(action.parent))
        setFilter('')
        revealUnit([...ancestors.map(key), key(action.parent)])
      }
      selectKey(selection)
      setEditor(null)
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
