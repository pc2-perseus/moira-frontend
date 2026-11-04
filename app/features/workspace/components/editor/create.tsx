import { useState } from 'react'
import { Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Spinner } from '@/components/ui/spinner'
import { Alert } from '@/components/ui/alert'
import Dialog from '@/components/ui/dialog'
import Fields from '@/features/workspace/components/editor/fields'
import Type from '@/features/workspace/components/editor/type'
import type { Editor } from '@/features/workspace/store/editor'
import useEditorStore from '@/features/workspace/hooks/useEditorStore'
import useUnitMutation from '@/features/workspace/hooks/useUnitMutation'
import type { Values } from '@/features/workspace/hooks/useUnitMutation'

export default function Create({
  action,
}: {
  action: Extract<Editor, { mode: 'create' }>
}) {
  const setEditor = useEditorStore((state) => state.setEditor)
  const mutation = useUnitMutation(action)
  const [kind, setKind] = useState<Values['kind']>('organization')
  const [values, setValues] = useState({
    name: '',
    short_code: '',
    authorised_project_id: '',
  })

  return (
    <Dialog
      title="Create unit"
      description={`Parent: ${action.parent.name}`}
      pending={mutation.isPending}
      onClose={() => setEditor(null)}
    >
      <form
        className="space-y-5"
        onSubmit={(event) => {
          event.preventDefault()
          if (
            !values.name.trim() ||
            !values.short_code.trim() ||
            mutation.isPending
          ) {
            return
          }
          mutation.mutate({ ...values, kind })
        }}
      >
        <fieldset disabled={mutation.isPending} className="space-y-4">
          <Type value={kind} onChange={setKind} disabled={mutation.isPending} />
          <Fields kind={kind} value={values} onChange={setValues} />
        </fieldset>
        {mutation.isError && (
          <Alert variant="destructive">{mutation.errorMessage}</Alert>
        )}
        <div className="flex justify-end gap-2">
          <Button
            type="button"
            variant="outline"
            disabled={mutation.isPending}
            onClick={() => setEditor(null)}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            disabled={
              mutation.isPending ||
              !values.name.trim() ||
              !values.short_code.trim()
            }
          >
            {mutation.isPending ? <Spinner /> : <Plus />}
            {mutation.isPending ? 'Creating' : 'Create'}
          </Button>
        </div>
      </form>
    </Dialog>
  )
}
