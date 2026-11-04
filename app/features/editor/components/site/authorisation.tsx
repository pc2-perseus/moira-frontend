import { FormProvider, useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import { Save } from 'lucide-react'
import type { NbsRead } from '@/lib/api'
import { Button } from '@/components/ui/button'
import { Spinner } from '@/components/ui/spinner'
import { Alert } from '@/components/ui/alert'
import Dialog from '@/components/ui/dialog'
import AuthorisationField from '@/features/editor/components/authorisation'
import useAuthorisationStore from '@/features/editor/hooks/site/useAuthorisationStore'
import { authorisationSchema } from '@/features/editor/schema/authorisation'
import useUpdateAuthorisation from '@/hooks/mutation/useUpdateAuthorisation'
import { errorMessage } from '@/lib/error'

export default function Authorisation({ site }: { site: NbsRead }) {
  const mutation = useUpdateAuthorisation()
  const close = useAuthorisationStore((state) => state.reset)
  const form = useForm({
    resolver: yupResolver(authorisationSchema),
    defaultValues: { authorisation_id: site.authorised_project_id ?? '' },
    mode: 'onChange',
  })

  return (
    <Dialog
      title="Authorised project ID"
      pending={mutation.isPending}
      isOpen
      onClose={close}
    >
      <FormProvider {...form}>
        <form
          noValidate
          className="space-y-5"
          onSubmit={form.handleSubmit((values) => {
            if (!mutation.isPending) {
              mutation.mutate(
                { siteId: site.id, ...values },
                { onSuccess: close },
              )
            }
          })}
        >
          <fieldset disabled={mutation.isPending}>
            <AuthorisationField site />
          </fieldset>
          {mutation.isError && (
            <Alert variant="destructive">{errorMessage(mutation.error)}</Alert>
          )}
          <div className="flex justify-end gap-2">
            <Button
              type="button"
              variant="outline"
              disabled={mutation.isPending}
              onClick={close}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={mutation.isPending || !form.formState.isValid}
            >
              {mutation.isPending ? <Spinner /> : <Save />}
              {mutation.isPending ? 'Saving' : 'Save'}
            </Button>
          </div>
        </form>
      </FormProvider>
    </Dialog>
  )
}
