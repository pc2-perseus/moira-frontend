import { useState, type ReactNode } from 'react'
import { Tabs } from '@base-ui/react/tabs'
import { RefreshCw } from 'lucide-react'
import type { BetreiberStandortRead } from '@/lib/api'
import { Alert } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Spinner } from '@/components/ui/spinner'
import useProviders from '@/hooks/query/useProviders'

export default function Providers({
  siteId,
  children,
}: {
  siteId: number
  children: (provider: BetreiberStandortRead | undefined) => ReactNode
}) {
  const query = useProviders(siteId)
  const [selected, select] = useState<number | null>(null)
  const providers = query.data ?? []
  const provider =
    providers.find((item) => item.id === selected) ?? providers[0]

  return (
    <div className="min-w-0 space-y-8">
      {query.isPending && (
        <p className="text-muted-foreground flex items-center gap-2 text-sm">
          <Spinner /> Loading providers
        </p>
      )}
      {query.isError && (
        <Alert variant="destructive" className="space-y-3">
          <p>Unable to load providers.</p>
          <Button
            variant="outline"
            disabled={query.isFetching}
            onClick={() => void query.refetch()}
          >
            {query.isFetching ? <Spinner /> : <RefreshCw />} Retry
          </Button>
        </Alert>
      )}
      {query.isSuccess && !providers.length && (
        <p className="text-muted-foreground text-sm">
          No providers are available.
        </p>
      )}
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
          <Tabs.Panel
            key={provider.id}
            value={provider.id}
            className="space-y-8"
          >
            {children(provider)}
          </Tabs.Panel>
        </Tabs.Root>
      ) : (
        children(undefined)
      )}
    </div>
  )
}
