import { FormProvider, useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import { Save } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Spinner } from '@/components/ui/spinner'
import Dialog from '@/components/ui/dialog'
import Fields from '@/features/editor/components/fields'
import Authorization from '@/features/editor/components/authorization'
import { organizationUnitSchema } from '@/features/editor/schema/organization-unit'
import type { OrganizationUnitValues } from '@/features/editor/types/forms'

export default function Form({
  title,
  values,
  pending,
  shortCodeLocked,
  onSubmit,
  onClose,
}: {
  title: string
  values: OrganizationUnitValues
  pending: boolean
  shortCodeLocked?: boolean
  onSubmit: (values: OrganizationUnitValues) => void
  onClose: () => void
}) {
  const form = useForm({
    resolver: yupResolver(organizationUnitSchema),
    defaultValues: values,
    mode: 'onChange',
  })

  return (
    <Dialog title={title} pending={pending} isOpen onClose={onClose}>
      <FormProvider {...form}>
        <form
          noValidate
          className="space-y-5"
          onSubmit={form.handleSubmit((values) => {
            if (!pending) {
              onSubmit(values)
            }
          })}
        >
          <fieldset disabled={pending} className="space-y-4">
            <Fields shortCodeLocked={shortCodeLocked} />
            <Authorization />
          </fieldset>
          <div className="flex justify-end gap-2">
            <Button
              type="button"
              variant="outline"
              disabled={pending}
              onClick={onClose}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={pending || !form.formState.isValid}>
              {pending ? <Spinner /> : <Save />}
              {pending ? 'Saving' : 'Save'}
            </Button>
          </div>
        </form>
      </FormProvider>
    </Dialog>
  )
}
