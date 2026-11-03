import type { Data } from '@/features/contingents/types/contingents'

export function getEntries(data: Data) {
  return data.budgets
    .map((budget) => ({
      budget,
      resource: data.resources.find(
        (resource) => resource.id === budget.resource_id,
      )!,
      duplicate: data.budgets.some(
        (other) =>
          other.id !== budget.id && other.resource_id === budget.resource_id,
      ),
    }))
    .sort(
      (a, b) =>
        a.resource.name.localeCompare(b.resource.name) ||
        Date.parse(a.budget.start_date) - Date.parse(b.budget.start_date) ||
        a.budget.id - b.budget.id,
    )
}
