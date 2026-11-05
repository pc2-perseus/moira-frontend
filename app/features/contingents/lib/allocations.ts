import { status } from '@/features/contingents/lib/contingents'
import type {
  AllocationField,
  AllocationPhase,
  AllocationRow,
  Data,
} from '@/features/contingents/types/contingents'
import { getEntries } from '@/features/contingents/lib/entries'
import type {
  ContingentRead,
  OrgUnitRead as OrganizationUnitRead,
} from '@/lib/api'

export function getAllocations(
  data: Data,
  selected: ContingentRead[],
  ancestors: OrganizationUnitRead[],
  now: number,
) {
  const phases: AllocationPhase[] = []
  const fields: AllocationField[] = []
  const tomorrow = new Date(now)
  tomorrow.setUTCDate(tomorrow.getUTCDate() + 1)
  tomorrow.setUTCHours(0, 0, 0, 0)

  const entries = getEntries(data).map((entry) => ({
    ...entry,
    allocations: selected.filter(
      (phase) => phase.nbs_contingent_id === entry.budget.id,
    ),
  }))

  const boundaries = new Set<number>()
  for (const { budget, resource, duplicate, allocations } of entries) {
    const start = Date.parse(budget.start_date)
    const end = Date.parse(budget.end_date)
    boundaries.add(start)
    boundaries.add(end)
    for (const allocation of allocations) {
      for (const date of [allocation.start_date, allocation.end_date]) {
        const at = Date.parse(date)
        if (start < at && at < end) {
          boundaries.add(at)
        }
      }
    }
    const pending = allocations.find(
      (phase) => status(phase, now) === 'Scheduled',
    )
    const effective =
      pending?.start_date ??
      new Date(Math.max(tomorrow.getTime(), start)).toISOString()
    const at = Date.parse(effective)
    const allocation = allocations.find(
      (phase) =>
        Date.parse(phase.start_date) <= at && at < Date.parse(phase.end_date),
    )
    const editable = at < end
    fields.push({
      budget,
      resource,
      duplicate,
      start_date: editable ? effective : null,
      weight: editable ? (allocation?.relative_share ?? 0) : 0,
    })
  }

  const dates = [...boundaries].sort((a, b) => b - a)
  for (let index = 1; index < dates.length; index++) {
    const start = dates[index]!
    const end = dates[index - 1]!
    const rows = entries.map(({ budget, resource, duplicate, allocations }) => {
      const available =
        Date.parse(budget.start_date) <= start &&
        start < Date.parse(budget.end_date)
      const allocation = allocations.find(
        (phase) =>
          available &&
          Date.parse(phase.start_date) <= start &&
          start < Date.parse(phase.end_date),
      )
      let value = allocation?.absolute_value ?? 0
      if (resource.type === 'cumulative') {
        // A saved allocation may span several displayed timeline tables.
        const period = allocation ?? budget
        const days =
          (Date.parse(period.end_date) - Date.parse(period.start_date)) /
          86_400_000
        value = (value / days) * 365
      }
      const row: AllocationRow = {
        budget,
        resource,
        duplicate,
        weight: allocation?.relative_share ?? 0,
        value,
      }
      if (row.weight > 0 && end > now) {
        const active = data.phases.filter(
          (phase) =>
            phase.nbs_contingent_id === budget.id &&
            Date.parse(phase.start_date) <= start &&
            start < Date.parse(phase.end_date),
        )
        const missing = ancestors.filter(
          (ancestor) =>
            !active.some((phase) => phase.org_unit_id === ancestor.id),
        )
        if (missing.length) {
          row.missing = missing
        }
      }

      return row
    })
    phases.push({
      start_date: new Date(start).toISOString(),
      end_date: new Date(end).toISOString(),
      rows,
    })
  }

  return { phases, fields, now }
}
