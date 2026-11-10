import { FormProvider, useForm, type DefaultValues } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import type { InferType, ObjectSchema } from 'yup'
import { Save } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Spinner } from '@/components/ui/spinner'
import Dialog from '@/components/ui/dialog'
import Fields from '@/features/editor/components/fields'

export default function Form<Values extends { name: string }>({
  title,
  schema,
  values,
  shortCode = false,
  pending,
  onSubmit,
  onClose,
}: {
  title: string
  schema: ObjectSchema<Values>
  values: DefaultValues<InferType<ObjectSchema<Values>>>
  shortCode?: boolean
  pending: boolean
  onSubmit: (values: InferType<ObjectSchema<Values>>) => void
  onClose: () => void
}) {
  const form = useForm({
    resolver: yupResolver(schema),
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
            <Fields shortCode={shortCode} />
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
