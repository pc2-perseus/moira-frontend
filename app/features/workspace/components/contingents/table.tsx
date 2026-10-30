import { Badge } from '@/components/ui/badge'
import Row from '@/features/workspace/components/contingents/row'
import { date, status } from '@/features/workspace/lib/contingents'
import type { AllocationRow } from '@/features/workspace/types/contingents'
import type { BetreiberStandortRead } from '@/lib/api'

export default function Table({
  rows,
  providers,
  showWeight = false,
}: {
  rows: AllocationRow[]
  providers: BetreiberStandortRead[]
  showWeight?: boolean
}) {
  const groups = new Map<string, AllocationRow[]>()
  for (const row of rows) {
    const groupKey = [
      row.budget.betreiberstandort_id,
      Date.parse(row.start_date),
      Date.parse(row.end_date),
    ].join(':')
    const group = groups.get(groupKey) ?? []
    group.push(row)
    groups.set(groupKey, group)
  }

  return (
    <div className="space-y-5">
      {[...groups]
        .sort(
          ([, left], [, right]) =>
            Date.parse(left[0]!.start_date) - Date.parse(right[0]!.start_date),
        )
        .map(([groupKey, group]) => {
          const first = group[0]!
          const state = status(first)

          return (
            <section key={groupKey} className="space-y-2">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
                <span className="font-semibold">
                  {
                    providers.find(
                      (provider) =>
                        provider.id === first.budget.betreiberstandort_id,
                    )!.name
                  }
                </span>
                <span className="text-muted-foreground">
                  {date(first.start_date)} – {date(first.end_date)}
                </span>
                {state !== 'Past' && (
                  <Badge
                    variant="outline"
                    className={
                      state === 'Current'
                        ? 'border-green-500/30 bg-green-500/10 text-green-700 dark:text-green-300'
                        : 'border-blue-500/30 bg-blue-500/10 text-blue-700 dark:text-blue-300'
                    }
                  >
                    {state === 'Current' ? 'Current' : 'Future'}
                  </Badge>
                )}
              </div>
              <div className="bg-card text-card-foreground overflow-hidden rounded-xl border">
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[26rem] text-left text-sm">
                    <thead className="bg-muted/50 text-muted-foreground border-b text-xs">
                      <tr>
                        <th className="px-5 py-3 font-medium">Resource</th>
                        {showWeight && (
                          <th className="px-5 py-3 text-right font-medium">
                            Weight
                          </th>
                        )}
                        <th className="px-5 py-3 text-right font-medium">
                          Allocated
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y">
                      {group.map((row) => (
                        <Row key={row.id} row={row} showWeight={showWeight} />
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </section>
          )
        })}
    </div>
  )
}
