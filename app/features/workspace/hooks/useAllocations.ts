import { useEffect, useMemo, useState } from 'react'
import useContingentStore from '@/features/workspace/hooks/useContingentStore'
import { getAllocations } from '@/features/workspace/lib/allocations'
import type { Data, Drafts } from '@/features/workspace/types/contingents'
import type { Site, Unit } from '@/features/workspace/types/units'

const empty: Drafts = {}

export default function useAllocations(site: Site, unit: Unit, data: Data) {
  const drafts = useContingentStore((state) => state.drafts[site.id] ?? empty)
  const [now, setNow] = useState(Date.now)
  useEffect(() => {
    const tomorrow = new Date(now)
    tomorrow.setUTCDate(tomorrow.getUTCDate() + 1)
    tomorrow.setUTCHours(0, 0, 0, 0)
    const boundaries = [...data.budgets, ...data.phases].flatMap((period) => [
      Date.parse(period.start_date),
      Date.parse(period.end_date),
    ])
    boundaries.push(tomorrow.getTime())
    const next = Math.min(...boundaries.filter((boundary) => boundary > now))
    if (!Number.isFinite(next)) {
      return
    }
    const timer = window.setTimeout(
      () => setNow(Date.now()),
      Math.min(next - now + 1, 2_147_483_647),
    )

    return () => window.clearTimeout(timer)
  }, [data, now])

  return useMemo(
    () => getAllocations({ site, data, drafts, now }, unit),
    [site, unit, data, drafts, now],
  )
}
