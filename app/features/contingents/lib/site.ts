import { getEntries } from '@/features/contingents/lib/entries'
import type {
  AllocationPhase,
  Data,
} from '@/features/contingents/types/contingents'

export function getSitePhases(data: Data): AllocationPhase[] {
  const entries = getEntries(data)
  const dates = [
    ...new Set(
      data.budgets.flatMap((budget) => [
        Date.parse(budget.start_date),
        Date.parse(budget.end_date),
      ]),
    ),
  ].sort((a, b) => b - a)
  const phases: AllocationPhase[] = []
  for (let index = 1; index < dates.length; index++) {
    const start = dates[index]!
    const end = dates[index - 1]!
    const rows = entries.map(({ budget, resource, duplicate }) => {
      const available =
        Date.parse(budget.start_date) <= start &&
        start < Date.parse(budget.end_date)
      let value = available ? budget.value : 0
      if (resource.type === 'cumulative') {
        const days =
          (Date.parse(budget.end_date) - Date.parse(budget.start_date)) /
          86_400_000
        value = (value / days) * 365
      }

      return { budget, resource, duplicate, value, weight: 0 }
    })
    phases.push({
      start_date: new Date(start).toISOString(),
      end_date: new Date(end).toISOString(),
      rows,
    })
  }

  return phases
}
