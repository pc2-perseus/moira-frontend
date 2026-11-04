import { useState } from 'react'
import { Save } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Spinner } from '@/components/ui/spinner'
import { Alert } from '@/components/ui/alert'
import Dialog from '@/components/ui/dialog'
import AuthorisationId from '@/features/workspace/components/editor/authorisation-id'
import type { Editor } from '@/features/workspace/store/editor'
import useEditorStore from '@/features/workspace/hooks/useEditorStore'
import useAuthorisationMutation from '@/features/workspace/hooks/useAuthorisationMutation'

export default function Authorisation({
  action,
}: {
  action: Extract<Editor, { mode: 'authorisation' }>
}) {
  const setEditor = useEditorStore((state) => state.setEditor)
  const mutation = useAuthorisationMutation(action.site)
  const [authorisationId, setAuthorisationId] = useState(
    action.site.authorised_project_id ?? '',
  )

  return (
    <Dialog
      title="Authorised project ID"
      description={`Site: ${action.site.name}`}
      pending={mutation.isPending}
      onClose={() => setEditor(null)}
    >
      <form
        className="space-y-5"
        onSubmit={(event) => {
          event.preventDefault()
          if (!mutation.isPending) {
            mutation.mutate(authorisationId)
          }
        }}
      >
        <fieldset disabled={mutation.isPending} className="space-y-4">
          <AuthorisationId
            value={authorisationId}
            onChange={setAuthorisationId}
            site
          />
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
          <Button type="submit" disabled={mutation.isPending}>
            {mutation.isPending ? <Spinner /> : <Save />}
            {mutation.isPending ? 'Saving' : 'Save'}
          </Button>
        </div>
      </form>
    </Dialog>
  )
}
