import { FormProvider, useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import { Save } from 'lucide-react'
import type { NbsRead } from '@/lib/api'
import { Button } from '@/components/ui/button'
import { Spinner } from '@/components/ui/spinner'
import Dialog from '@/components/ui/dialog'
import AuthorizationField from '@/features/editor/components/authorization'
import useAuthorizationStore from '@/features/editor/hooks/site/useAuthorizationStore'
import { authorizationSchema } from '@/features/editor/schema/authorization'
import useUpdateAuthorization from '@/hooks/mutation/useUpdateAuthorization'

export default function Authorization({ site }: { site: NbsRead }) {
  const mutation = useUpdateAuthorization()
  const close = useAuthorizationStore((state) => state.reset)
  const form = useForm({
    resolver: yupResolver(authorizationSchema),
    defaultValues: { authorization_id: site.authorised_project_id ?? '' },
    mode: 'onChange',
  })

  return (
    <Dialog
      title="Authorized project ID"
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
            <AuthorizationField site />
          </fieldset>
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
