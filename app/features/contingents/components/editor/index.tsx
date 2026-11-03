import { useState } from 'react'
import { useIsMutating } from '@tanstack/react-query'
import { errorMessage } from '@/lib/error'
import { FormProvider, useForm, useWatch } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import { Save, X } from 'lucide-react'
import { Alert } from '@/components/ui/alert.tsx'
import { Button } from '@/components/ui/button.tsx'
import { Spinner } from '@/components/ui/spinner.tsx'
import Row from '@/features/contingents/components/editor/row.tsx'
import Table from '@/features/contingents/components/table.tsx'
import Item from '@/features/contingents/components/timeline/item.tsx'
import useContingentMutation from '@/features/contingents/hooks/useContingentMutation.ts'
import { contingentSchema } from '@/features/contingents/schema/contingents.ts'
import type {
  AllocationField,
  Target,
} from '@/features/contingents/types/contingents.ts'

export default function Editor({
  siteId,
  target,
  fields,
  onClose,
}: {
  siteId: number
  target: Target
  fields: AllocationField[]
  onClose: () => void
}) {
  const [defaults, setDefaults] = useState(() =>
    Object.fromEntries(
      fields
        .filter((field) => field.start_date !== null)
        .map((field) => ['budget_' + field.budget.id, String(field.weight)]),
    ),
  )
  const form = useForm({
    defaultValues: defaults,
    resolver: yupResolver(contingentSchema(defaults)),
    mode: 'onChange',
  })
  const values = useWatch({ control: form.control })
  const changes = fields.flatMap((field) => {
    const name = 'budget_' + field.budget.id
    const value = values[name]?.trim()
    if (
      field.start_date === null ||
      !value ||
      Number(value) === Number(defaults[name])
    ) {
      return []
    }

    return [{ field, share: Number(value) }]
  })
  const mutation = useContingentMutation(siteId, target, ({ field, share }) => {
    setDefaults((previous) => ({
      ...previous,
      ['budget_' + field.budget.id]: String(share),
    }))
  })
  const pending =
    useIsMutating({ mutationKey: ['contingents', siteId, 'save'] }) > 0
  const error = mutation.error
  let message = ''
  if (error) {
    message = errorMessage(
      error,
      'Unable to save this contingent. Please try again.',
    )
    if ('allocationLabel' in error) {
      message = String(error.allocationLabel) + ': ' + message
    }
  }
  const editable = fields.filter((field) => field.start_date !== null)
  const first = editable[0]
  const period =
    first?.start_date &&
    editable.every(
      (field) =>
        Date.parse(field.start_date!) === Date.parse(first.start_date!) &&
        Date.parse(field.budget.end_date) === Date.parse(first.budget.end_date),
    )
      ? { start_date: first.start_date, end_date: first.budget.end_date }
      : undefined

  return (
    <Item period={period} state="Draft">
      <FormProvider {...form}>
        <form
          noValidate
          className="min-w-0 space-y-4"
          onSubmit={form.handleSubmit(() => {
            if (!changes.length || pending) {
              return
            }
            mutation.mutate(changes, { onSuccess: onClose })
          })}
        >
          <fieldset disabled={pending} className="min-w-0">
            <Table showWeight>
              {fields.map((field) => (
                <Row key={field.budget.id} field={field} showDates={!period} />
              ))}
            </Table>
          </fieldset>
          {message && (
            <Alert variant="destructive">
              {message} Saved rows are kept; retry to save the remaining
              changes.
            </Alert>
          )}
          <div className="flex justify-end gap-2">
            <Button
              type="button"
              variant="outline"
              disabled={pending}
              onClick={onClose}
            >
              <X /> Cancel
            </Button>
            <Button
              type="submit"
              disabled={!form.formState.isValid || !changes.length || pending}
            >
              {pending ? <Spinner /> : <Save />}
              {pending ? 'Saving' : 'Save'}
            </Button>
          </div>
        </form>
      </FormProvider>
    </Item>
  )
}
