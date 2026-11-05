import { useId } from 'react'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import { Save } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Spinner } from '@/components/ui/spinner'
import { Alert } from '@/components/ui/alert'
import { cidSchema } from '@/features/cid/schema/cid'
import { errorMessage } from '@/lib/error'
import { cn } from '@/lib/utils'

export default function Form({
  cid,
  pending,
  error,
  onSubmit,
  onClose,
}: {
  cid: string | null
  pending: boolean
  error: unknown
  onSubmit: (cid: string | null) => void
  onClose: () => void
}) {
  const id = useId()
  const form = useForm({
    resolver: yupResolver(cidSchema),
    defaultValues: { cid: cid ?? '' },
    mode: 'onChange',
  })

  return (
    <form
      noValidate
      className="space-y-5"
      onSubmit={form.handleSubmit(({ cid }) => {
        if (!pending) {
          onSubmit(cid || null)
        }
      })}
    >
      <fieldset disabled={pending}>
        <div className="space-y-2">
          <label htmlFor={id} className="block text-sm font-medium">
            CID
          </label>
          <Input
            id={id}
            autoFocus
            inputMode="numeric"
            maxLength={6}
            placeholder="6 digits"
            {...form.register('cid')}
            className={cn(
              'font-mono',
              form.formState.errors.cid && 'border-destructive',
            )}
          />
        </div>
      </fieldset>
      {form.formState.errors.cid && (
        <p className="text-destructive text-xs">
          {form.formState.errors.cid.message}
        </p>
      )}
      <p className="text-muted-foreground text-xs">
        Leave empty to remove the CID for this provider.
      </p>
      {!!error && <Alert variant="destructive">{errorMessage(error)}</Alert>}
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
  )
}
