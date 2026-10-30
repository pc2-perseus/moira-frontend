import { useIsMutating } from '@tanstack/react-query'
import { TriangleAlert } from 'lucide-react'
import { Input } from '@/components/ui/input'
import useContingentStore from '@/features/workspace/hooks/useContingentStore'
import { amount } from '@/features/workspace/lib/contingents'
import type { AllocationRow } from '@/features/workspace/types/contingents'

export default function Row({
  row,
  showWeight,
}: {
  row: AllocationRow
  showWeight: boolean
}) {
  const setWeight = useContingentStore((state) => state.setWeight)
  const generation = useContingentStore((state) => state.generation)
  const pending =
    useIsMutating({
      mutationKey: [
        'workspace',
        'contingents',
        row.budget.nbs_id,
        'save',
        generation,
      ],
    }) > 0

  return (
    <tr>
      <td className="px-5 py-4">
        <p className="font-medium">{row.resource.name}</p>
        {row.missing && (
          <p className="mt-1 flex items-start gap-1 text-xs text-amber-700 dark:text-amber-300">
            <TriangleAlert className="mt-0.5 size-3 shrink-0" />
            Missing allocation:{' '}
            {row.missing.map((unit) => unit.name).join(', ')}
          </p>
        )}
      </td>
      {showWeight && (
        <td className="px-5 py-4 text-right tabular-nums">
          {row.input ? (
            <label className="inline-block w-20">
              <span className="sr-only">{row.resource.name} weight</span>
              <Input
                type="number"
                min={1}
                max={Number.MAX_SAFE_INTEGER}
                step={1}
                required={row.input.required}
                disabled={pending}
                value={row.input.value}
                placeholder="—"
                className="text-right"
                onChange={(event) =>
                  setWeight(
                    row.budget.nbs_id,
                    row.input!.unitKey,
                    row.budget.id,
                    event.target.value,
                    row.input!.baseline,
                  )
                }
              />
            </label>
          ) : (
            (row.weight ?? '—')
          )}
        </td>
      )}
      <td className="px-5 py-4 text-right tabular-nums">
        {row.value === null ? '—' : amount(row.value, row.resource)}
      </td>
    </tr>
  )
}
