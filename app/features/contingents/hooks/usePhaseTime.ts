import { useEffect, useState } from 'react'
import type { ContingentRead, NbsContingentRead } from '@/lib/api'

export default function usePhaseTime(
  budgets: NbsContingentRead[],
  phases: ContingentRead[],
) {
  const [now, setNow] = useState(Date.now)
  useEffect(() => {
    const tomorrow = new Date(now)
    tomorrow.setUTCDate(tomorrow.getUTCDate() + 1)
    tomorrow.setUTCHours(0, 0, 0, 0)
    const boundaries = [...budgets, ...phases].flatMap((period) => [
      Date.parse(period.start_date),
      Date.parse(period.end_date),
    ])
    boundaries.push(tomorrow.getTime())
    const next = Math.min(...boundaries.filter((boundary) => boundary > now))
    const timer = window.setTimeout(
      () => setNow(Date.now()),
      Math.min(next - now + 1, 2_147_483_647),
    )

    return () => window.clearTimeout(timer)
  }, [budgets, phases, now])

  return now
}
