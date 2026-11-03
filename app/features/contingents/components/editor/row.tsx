import { useFormContext } from 'react-hook-form'
import { Input } from '@/components/ui/input.tsx'
import { amount, date } from '@/features/contingents/lib/contingents.ts'
import type { AllocationField } from '@/features/contingents/types/contingents.ts'
import type { ContingentValues } from '@/features/contingents/types/forms'
import { cn } from '@/lib/utils.ts'

export default function Row({
  field,
  showDates,
}: {
  field: AllocationField
  showDates: boolean
}) {
  const {
    register,
    formState: { errors },
  } = useFormContext<ContingentValues>()
  const name = 'budget_' + field.budget.id
  const error = errors[name]
  const editable = field.start_date !== null

  return (
    <tr>
      <td className="px-5 py-4">
        <p className="font-medium">{field.resource.name}</p>
        {field.duplicate && (
          <p className="text-muted-foreground mt-1 text-xs">
            {date(field.budget.start_date)} – {date(field.budget.end_date)} · #
            {field.budget.id}
          </p>
        )}
        {showDates && field.start_date !== null && (
          <p className="text-muted-foreground mt-1 text-xs">
            Effective {date(field.start_date)} – {date(field.budget.end_date)}
          </p>
        )}
      </td>
      <td className="px-5 py-4 text-right tabular-nums">
        {editable ? (
          <label className="inline-block w-20">
            <span className="sr-only">{field.resource.name} weight</span>
            <Input
              {...register(name)}
              type="number"
              min={0}
              max={1000}
              step={1}
              className={cn('text-right', error && 'border-destructive')}
            />
          </label>
        ) : (
          0
        )}
        {error && (
          <p className="text-destructive mt-1 text-xs">{error.message}</p>
        )}
      </td>
      <td className="px-5 py-4 text-right tabular-nums">
        {editable ? '—' : amount(0, field.resource)}
      </td>
    </tr>
  )
}
