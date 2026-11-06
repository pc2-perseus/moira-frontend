import { TriangleAlert } from 'lucide-react'
import { amount, date } from '@/features/contingents/lib/contingents.ts'
import type { AllocationRow } from '@/features/contingents/types/contingents.ts'

export default function Row({
  row,
  showWeight,
  showPercentage,
}: {
  row: AllocationRow
  showWeight: boolean
  showPercentage: boolean
}) {
  const percentage =
    row.percentage === undefined
      ? '—'
      : new Intl.NumberFormat('en', {
          style: 'percent',
          maximumFractionDigits: 2,
        }).format(row.percentage / 100)

  return (
    <tr>
      <td className="px-5 py-4">
        <p className="font-medium">{row.resource.name}</p>
        {row.duplicate && (
          <p className="text-muted-foreground mt-1 text-xs">
            {date(row.budget.start_date)} – {date(row.budget.end_date)} · #
            {row.budget.id}
          </p>
        )}
        {row.missing && (
          <p className="mt-1 flex items-start gap-1 text-xs text-amber-700 dark:text-amber-300">
            <TriangleAlert className="mt-0.5 size-3 shrink-0" />
            Missing allocation:{' '}
            {row.missing.map((unit) => unit.name).join(', ')}
          </p>
        )}
      </td>
      {showWeight && (
        <td className="px-5 py-4 text-right tabular-nums">{row.weight}</td>
      )}
      <td className="px-5 py-4 text-right tabular-nums">
        {amount(row.value, row.resource)}
      </td>
      {showPercentage && (
        <td className="px-5 py-4 text-right tabular-nums">{percentage}</td>
      )}
    </tr>
  )
}
