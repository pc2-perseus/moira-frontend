import { Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Spinner } from '@/components/ui/spinner'
import { Alert } from '@/components/ui/alert'
import Dialog from '@/components/ui/dialog'
import type { Editor } from '@/features/workspace/store/editor'
import useEditorStore from '@/features/workspace/hooks/useEditorStore'
import useUnitMutation from '@/features/workspace/hooks/useUnitMutation'
import { isOrganization } from '@/features/workspace/lib/units'

export default function Delete({
  action,
}: {
  action: Extract<Editor, { mode: 'edit' | 'delete' }>
}) {
  const setEditor = useEditorStore((state) => state.setEditor)
  const mutation = useUnitMutation(action)

  return (
    <Dialog
      title={`Delete ${action.unit.name}?`}
      description={
        isOrganization(action.unit)
          ? 'This permanently deletes this unit, all its descendant org and research units, and their provider links. Providers are retained. This action cannot be undone.'
          : 'This permanently deletes this research unit and its provider links. Providers are retained. This action cannot be undone.'
      }
      pending={mutation.isPending}
      onClose={() => setEditor(null)}
    >
      {mutation.isError && (
        <Alert variant="destructive">{mutation.errorMessage}</Alert>
      )}
      <div className="flex justify-end gap-2">
        <Button
          variant="outline"
          disabled={mutation.isPending}
          onClick={() => setEditor(null)}
        >
          Cancel
        </Button>
        <Button
          variant="destructive"
          disabled={mutation.isPending}
          onClick={() => mutation.mutate(undefined)}
        >
          {mutation.isPending ? <Spinner /> : <Trash2 />}
          {mutation.isPending ? 'Deleting' : 'Delete'}
        </Button>
      </div>
    </Dialog>
  )
}
