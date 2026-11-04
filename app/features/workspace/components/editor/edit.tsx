import { useState } from 'react'
import { Save } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Spinner } from '@/components/ui/spinner'
import { Alert } from '@/components/ui/alert'
import Dialog from '@/components/ui/dialog'
import Fields from '@/features/workspace/components/editor/fields'
import type { Editor } from '@/features/workspace/store/editor'
import { isOrganization } from '@/features/workspace/lib/units'
import useEditorStore from '@/features/workspace/hooks/useEditorStore'
import useUnitMutation from '@/features/workspace/hooks/useUnitMutation'

export default function Edit({
  action,
}: {
  action: Extract<Editor, { mode: 'edit' | 'delete' }>
}) {
  const setEditor = useEditorStore((state) => state.setEditor)
  const mutation = useUnitMutation(action)
  const [values, setValues] = useState({
    name: action.unit.name,
    short_code: action.unit.short_code,
    authorisation_id: isOrganization(action.unit)
      ? (action.unit.authorised_project_id ?? '')
      : '',
  })
  const kind = isOrganization(action.unit) ? 'organization' : 'research'

  return (
    <Dialog
      title="Edit unit"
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
            {mutation.isPending ? <Spinner /> : <Save />}
            {mutation.isPending ? 'Saving' : 'Save'}
          </Button>
        </div>
      </form>
    </Dialog>
  )
}
