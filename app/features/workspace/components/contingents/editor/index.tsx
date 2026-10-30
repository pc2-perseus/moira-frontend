import { Save, Undo2 } from 'lucide-react'
import { Alert } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Spinner } from '@/components/ui/spinner'
import Table from '@/features/workspace/components/contingents/table'
import Changes from '@/features/workspace/components/contingents/changes'
import useAllocations from '@/features/workspace/hooks/useAllocations'
import useContingentMutation from '@/features/workspace/hooks/useContingentMutation'
import useContingentStore from '@/features/workspace/hooks/useContingentStore'
import { isSite } from '@/features/workspace/lib/units'
import { status } from '@/features/workspace/lib/contingents'
import type { Data } from '@/features/workspace/types/contingents'
import type { Site, Unit } from '@/features/workspace/types/units'

export default function Editor({
  unit,
  site,
  data,
}: {
  unit: Unit
  site: Site
  data: Data
}) {
  const allocations = useAllocations(site, unit, data)
  const mutation = useContingentMutation(site.id)
  const discard = useContingentStore((state) => state.discard)
  const hasDrafts = useContingentStore((state) =>
    Boolean(Object.keys(state.drafts[site.id] ?? {}).length),
  )
  const { rows } = allocations
  const current = rows.filter((row) => status(row) === 'Current')
  const future = rows.filter((row) => status(row) === 'Scheduled')
  const history = rows
    .filter((row) => status(row) === 'Past')
    .sort(
      (left, right) =>
        Date.parse(right.start_date) - Date.parse(left.start_date),
    )
  const valid = allocations.invalid.length === 0
  const count = allocations.changes.length

  return (
    <form
      className="min-w-0 space-y-4"
      onSubmit={(event) => {
        event.preventDefault()
        if (!valid || !count || mutation.pending) {
          return
        }
        mutation.save(allocations.changes)
      }}
    >
      <h2 className="text-sm font-semibold">
        {isSite(unit) ? 'Provider contingents' : 'Contingents'}
      </h2>
      {current.length ? (
        <Table
          rows={current}
          providers={site.betreiberstandorte}
          showWeight={!isSite(unit)}
        />
      ) : (
        <p className="text-muted-foreground text-sm">
          {future.length
            ? 'No current allocations are available.'
            : 'No provider budgets are available.'}
        </p>
      )}
      <div className="space-y-3">
        <Changes changes={allocations.changes} />
        <div className="flex flex-wrap items-center justify-between gap-3">
          {count > 0 && (
            <p className="text-muted-foreground text-xs">
              {count} unsaved {count === 1 ? 'change' : 'changes'} in{' '}
              {site.name}
            </p>
          )}
          <div className="ml-auto flex gap-2">
            {hasDrafts && (
              <Button
                type="button"
                variant="outline"
                disabled={mutation.pending}
                onClick={() => discard(site.id)}
              >
                <Undo2 /> Discard
              </Button>
            )}
            <Button
              type="submit"
              disabled={!valid || !count || mutation.pending}
            >
              {mutation.pending ? <Spinner /> : <Save />}{' '}
              {mutation.pending ? 'Saving' : 'Save'}
              {count > 0 ? ' (' + count + ')' : ''}
            </Button>
          </div>
        </div>
        {mutation.errorMessage && (
          <Alert variant="destructive">
            {mutation.errorMessage} Saved rows are kept; retry to save the
            remaining changes.
          </Alert>
        )}
        {!valid && (
          <Alert variant="destructive">
            Enter positive whole-number weights within the budget period.
            Existing allocations cannot be cleared:{' '}
            {allocations.invalid.join(', ')}.
          </Alert>
        )}
      </div>
      {future.length > 0 && (
        <Table
          rows={future}
          providers={site.betreiberstandorte}
          showWeight={!isSite(unit)}
        />
      )}
      {history.length > 0 && (
        <details className="space-y-4">
          <summary className="text-muted-foreground cursor-pointer text-sm font-medium">
            Past periods ({history.length})
          </summary>
          <Table
            rows={history}
            providers={site.betreiberstandorte}
            showWeight={!isSite(unit)}
          />
        </details>
      )}
    </form>
  )
}
