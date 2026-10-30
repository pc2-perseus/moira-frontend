import { isSite, key } from '@/features/workspace/lib/units'
import { status } from '@/features/workspace/lib/contingents'
import type {
  AllocationRow,
  Change,
  Context,
  Data,
  Node,
} from '@/features/workspace/types/contingents'
import type { Organization, Site, Unit } from '@/features/workspace/types/units'
import type { ContingentRead } from '@/lib/api'

export function indexUnits(site: Site) {
  const nodes = new Map<string, Node>()
  function visit(unit: Organization | Site, ancestors: Organization[]) {
    for (const organization of unit.org_units) {
      nodes.set(key(organization), { unit: organization, ancestors })
      visit(organization, [...ancestors, organization])
    }
    for (const research of unit.research_units) {
      nodes.set(key(research), { unit: research, ancestors })
    }
  }
  visit(site, [])

  return nodes
}

export function phaseKey(phase: ContingentRead) {
  if (phase.org_unit_id !== null) {
    return 'organization:' + phase.org_unit_id
  }

  return 'research:' + phase.research_unit_id
}

export function effectiveStart(
  phases: ContingentRead[],
  budget: Data['budgets'][number],
  now: number,
) {
  const pending = phases.find((phase) => Date.parse(phase.start_date) > now)
  if (pending) {
    return pending.start_date
  }
  const day = new Date(now)
  day.setUTCHours(0, 0, 0, 0)
  const start = Math.max(
    day.getTime() + 86_400_000,
    Date.parse(budget.start_date),
  )

  return new Date(start).toISOString()
}

function getChanges({ data, drafts, now }: Context, nodes: Map<string, Node>) {
  const changes: Change[] = []
  const invalid: string[] = []
  for (const [unitKey, values] of Object.entries(drafts)) {
    const node = nodes.get(unitKey)
    if (!node) {
      continue
    }
    for (const [budgetId, draft] of Object.entries(values)) {
      const budget = data.budgets.find(
        (budget) => budget.id === Number(budgetId),
      )
      if (!budget) {
        continue
      }
      const resource = data.resources.find(
        (resource) => resource.id === budget.resource_id,
      )!
      const phases = data.phases.filter(
        (phase) =>
          phase.nbs_contingent_id === budget.id && phaseKey(phase) === unitKey,
      )
      const pending = phases.find((phase) => Date.parse(phase.start_date) > now)
      const current = phases.find((phase) => status(phase, now) === 'Current')
      const previous = (pending ?? current)?.relative_share ?? null
      const value = draft.trim()
      if (!value && previous === null) {
        continue
      }
      const share = Number(value)
      if (value && share === previous) {
        continue
      }
      const start_date = effectiveStart(phases, budget, now)
      if (
        !value ||
        !Number.isSafeInteger(share) ||
        share < 1 ||
        Date.parse(start_date) >= Date.parse(budget.end_date)
      ) {
        invalid.push(node.unit.name + ' · ' + resource.name)
        continue
      }
      changes.push({
        node,
        budget,
        resource,
        previous,
        share,
        start_date,
      })
    }
  }
  changes.sort(
    (left, right) =>
      left.budget.id - right.budget.id ||
      right.node.ancestors.length - left.node.ancestors.length ||
      key(left.node.unit).localeCompare(key(right.node.unit)),
  )

  return { changes, invalid }
}

export function getAllocations(context: Context, unit: Unit) {
  const { site, data, drafts, now } = context
  const nodes = indexUnits(site)
  const { changes, invalid } = getChanges(context, nodes)
  const rows: AllocationRow[] = []
  const unitKey = key(unit)
  const node = nodes.get(unitKey)

  for (const budget of data.budgets) {
    const resource = data.resources.find(
      (resource) => resource.id === budget.resource_id,
    )!
    const base = { budget, resource }
    if (isSite(unit)) {
      rows.push({
        ...base,
        id: 'budget:' + budget.id,
        start_date: budget.start_date,
        end_date: budget.end_date,
        weight: null,
        value: budget.value,
      })
      continue
    }
    const phases = data.phases.filter(
      (phase) =>
        phase.nbs_contingent_id === budget.id && phaseKey(phase) === unitKey,
    )
    const pending = phases.find((phase) => Date.parse(phase.start_date) > now)
    const current = phases.find((phase) => status(phase, now) === 'Current')
    const start = effectiveStart(phases, budget, now)
    const editable =
      status(budget, now) === 'Current' &&
      Date.parse(start) < Date.parse(budget.end_date)
    const baseline = current ? String(current.relative_share) : ''
    const input: AllocationRow['input'] = editable
      ? {
          unitKey,
          value: drafts[unitKey]?.[budget.id] ?? baseline,
          baseline:
            pending && pending.relative_share !== current?.relative_share
              ? undefined
              : baseline,
          required: Boolean(current),
        }
      : undefined
    for (const phase of phases) {
      const row: AllocationRow = {
        ...base,
        id: 'phase:' + phase.id,
        start_date: phase.start_date,
        end_date: phase.end_date,
        weight: phase.relative_share,
        value: phase.absolute_value,
        input: phase === current ? input : undefined,
      }
      if (status(phase, now) !== 'Past') {
        const at = Date.parse(phase.start_date)
        const active = data.phases.filter(
          (phase) =>
            phase.nbs_contingent_id === budget.id &&
            Date.parse(phase.start_date) <= at &&
            at < Date.parse(phase.end_date),
        )
        const missing = node!.ancestors.filter(
          (ancestor) =>
            !active.some((phase) => phase.org_unit_id === ancestor.id),
        )
        if (missing.length) {
          row.missing = missing
        }
      }
      rows.push(row)
    }
    if (!current && input) {
      rows.push({
        ...base,
        id: unitKey + ':' + budget.id + ':current',
        start_date: budget.start_date,
        end_date: start,
        weight: null,
        value: null,
        input,
      })
    }
  }

  return { changes, invalid, rows }
}
