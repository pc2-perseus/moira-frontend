import { useMemo, useState, type ReactNode } from 'react'
import { Tabs } from '@base-ui/react/tabs'
import usePhaseTime from '@/features/contingents/hooks/usePhaseTime'
import type { Data } from '@/features/contingents/types/contingents'
import type { BetreiberStandortRead } from '@/lib/api'

export default function Providers({
  title,
  children,
  providers,
  data,
}: {
  title: string
  children: (
    data: Data,
    now: number,
    provider: BetreiberStandortRead,
  ) => ReactNode
  providers: BetreiberStandortRead[]
  data: Data
}) {
  const now = usePhaseTime(data.budgets, data.phases)
  const [selected, select] = useState<number | null>(null)
  const provider =
    providers.find((provider) => provider.id === selected) ?? providers[0]
  const providerId = provider?.id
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
      {provider ? (
        <Tabs.Root
          value={provider.id}
          onValueChange={select}
          className="min-w-0 space-y-6"
        >
          <Tabs.List
            activateOnFocus
            className="flex gap-5 overflow-x-auto border-b"
          >
            {providers.map((item) => (
              <Tabs.Tab
                key={item.id}
                value={item.id}
                type="button"
                className="text-muted-foreground hover:text-foreground data-active:border-primary data-active:text-foreground focus-visible:ring-ring inline-flex shrink-0 items-center gap-2 border-b-2 border-transparent px-1 py-3 text-sm font-medium whitespace-nowrap outline-none focus-visible:ring-2 focus-visible:ring-inset"
              >
                {item.name}
              </Tabs.Tab>
            ))}
          </Tabs.List>
          <Tabs.Panel key={provider.id} value={provider.id}>
            {children(scoped, now, provider)}
          </Tabs.Panel>
        </Tabs.Root>
      ) : (
        <p className="text-muted-foreground text-sm">
          No providers are available.
        </p>
      )}
    </section>
  )
}
