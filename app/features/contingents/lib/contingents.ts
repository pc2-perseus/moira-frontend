import type { ContingentRead, ResourceRead } from '@/lib/api'

export function status(
  period: Pick<ContingentRead, 'start_date' | 'end_date'>,
  now = Date.now(),
) {
  if (Date.parse(period.end_date) <= now) {
    return 'Past'
  }
  if (Date.parse(period.start_date) > now) {
    return 'Scheduled'
  }

  return 'Current'
}

export function date(value: string) {
  return new Intl.DateTimeFormat('en-GB', {
    dateStyle: 'medium',
    timeZone: 'UTC',
  }).format(new Date(value))
}

export function amount(value: number, resource: ResourceRead) {
  const formatted = new Intl.NumberFormat('en', {
    maximumSignificantDigits: 6,
  }).format(value / resource.unit_factor)

  return `${formatted} ${resource.unit}${resource.type === 'cumulative' ? ' / day' : ''}`
}
