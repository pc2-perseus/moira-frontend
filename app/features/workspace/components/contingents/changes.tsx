import useDetails from '@/features/workspace/hooks/useDetails'
import { date } from '@/features/workspace/lib/contingents'
import { key } from '@/features/workspace/lib/units'
import type { Change } from '@/features/workspace/types/contingents'

export default function Changes({ changes }: { changes: Change[] }) {
  const { select } = useDetails()
  if (!changes.length) {
    return null
  }

  return (
    <details className="bg-muted/30 rounded-lg border p-4 text-sm">
      <summary className="cursor-pointer font-medium">
        Changes ({changes.length})
      </summary>
      <ul className="mt-3 space-y-2">
        {changes.map((change) => (
          <li key={change.budget.id + ':' + key(change.node.unit)}>
            <button
              type="button"
              className="font-medium underline underline-offset-2"
              onClick={() => select(change.node.unit)}
            >
              {change.node.unit.name}
            </button>
            {' · '}
            {change.resource.name}: {change.previous ?? 'Unassigned'} →{' '}
            {change.share}
            <span className="text-muted-foreground">
              {' · '}from {date(change.start_date)}
            </span>
          </li>
        ))}
      </ul>
    </details>
  )
}
