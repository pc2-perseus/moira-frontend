import { FormProvider, useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import { Save } from 'lucide-react'
import type { OrgUnitRead as OrganizationUnitRead } from '@/lib/api'
import { Button } from '@/components/ui/button'
import { Spinner } from '@/components/ui/spinner'
import Dialog from '@/components/ui/dialog'
import AuthorizationField from '@/features/editor/components/authorization'
import useAuthorizationStore from '@/features/editor/hooks/organization-unit/useAuthorizationStore'
import { authorizationSchema } from '@/features/editor/schema/authorization'
import useUpdateOrganizationUnit from '@/hooks/mutation/useUpdateOrganizationUnit'

export default function Authorization({
  unit,
}: {
  unit: OrganizationUnitRead
}) {
  const mutation = useUpdateOrganizationUnit()
  const close = useAuthorizationStore((state) => state.reset)
  const form = useForm({
    resolver: yupResolver(authorizationSchema),
    defaultValues: { authorization_id: unit.authorized_group_id ?? '' },
    mode: 'onChange',
  })

  return (
    <Dialog
      title="Authorized group ID"
      pending={mutation.isPending}
      isOpen
      onClose={close}
    >
      <FormProvider {...form}>
        <form
          noValidate
          className="space-y-5"
          onSubmit={form.handleSubmit(({ authorization_id }) => {
            if (!mutation.isPending) {
              mutation.mutate(
                {
                  unit,
                  body: {
                    name: unit.name,
                    short_code: unit.short_code,
                    parent_id: unit.parent_id,
                    authorized_group_id: authorization_id || null,
                  },
                },
                { onSuccess: close },
              )
            }
          })}
        >
          <fieldset disabled={mutation.isPending}>
            <AuthorizationField />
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
