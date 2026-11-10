import { useMemo, type ReactNode } from 'react'
import usePhaseTime from '@/features/contingents/hooks/usePhaseTime'
import type { Data } from '@/features/contingents/types/contingents'

export default function Content({
  title,
  children,
  providerId,
  data,
}: {
  title: string
  children: (data: Data, now: number) => ReactNode
  providerId: number
  data: Data
}) {
  const now = usePhaseTime(data.budgets, data.phases)
  const scoped = useMemo(
    () => ({
      ...data,
      budgets: data.budgets.filter(
        (budget) => budget.betreiberstandort_id === providerId,
      ),
    }),
    [data, providerId],
  )

  return (
    <section className="min-w-0 space-y-4">
      <h2 className="text-sm font-semibold">{title}</h2>
      {children(scoped, now)}
    </section>
  )
}
