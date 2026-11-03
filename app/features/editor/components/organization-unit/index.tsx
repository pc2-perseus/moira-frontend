import { useEffect } from 'react'
import Create from '@/features/editor/components/organization-unit/create'
import Update from '@/features/editor/components/organization-unit/update'
import Delete from '@/features/editor/components/organization-unit/delete'
import useCreateStore from '@/features/editor/hooks/organization-unit/useCreateStore'
import useUpdateStore from '@/features/editor/hooks/organization-unit/useUpdateStore'
import useDeleteStore from '@/features/editor/hooks/organization-unit/useDeleteStore'

export default function Dialogs() {
  const create = useCreateStore((state) => state.editor)
  const update = useUpdateStore((state) => state.editor)
  const remove = useDeleteStore((state) => state.editor)
  const resetCreate = useCreateStore((state) => state.reset)
  const resetUpdate = useUpdateStore((state) => state.reset)
  const resetDelete = useDeleteStore((state) => state.reset)
  useEffect(
    () => () => {
      resetCreate()
      resetUpdate()
      resetDelete()
    },
    [resetCreate, resetUpdate, resetDelete],
  )

  return (
    <>
      {create && (
        <Create key={create.siteId + ':' + create.parentId} action={create} />
      )}
      {update && <Update key={update.id} unit={update} />}
      {remove && <Delete key={remove.id} unit={remove} />}
    </>
  )
}
