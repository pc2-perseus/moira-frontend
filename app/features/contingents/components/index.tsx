import type { ReactNode } from 'react'
import type { BetreiberStandortRead } from '@/lib/api'
import { RefreshCw } from 'lucide-react'
import { Alert } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Spinner } from '@/components/ui/spinner'
import Content from '@/features/contingents/components/content'
import useContingents from '@/hooks/query/useContingents'
import useNbsContingents from '@/hooks/query/useNbsContingents'
import useResources from '@/hooks/query/useResources'
import type { Data } from '@/features/contingents/types/contingents'

export default function Contingents({
  siteId,
  provider,
  title = 'Contingents',
  children,
}: {
  siteId: number
  provider: BetreiberStandortRead
  title?: string
  children: (data: Data, now: number) => ReactNode
}) {
  const resources = useResources(siteId)
  const budgets = useNbsContingents(siteId)
  const phases = useContingents(siteId)
  const queries = [resources, budgets, phases]
  const fetching = queries.some((query) => query.isFetching)
  const failed = queries.some((query) => query.isError)
  const refetch = () => {
    for (const query of queries) {
      void query.refetch()
    }
  }
  if (queries.some((query) => query.isPending)) {
    return (
      <section className="text-muted-foreground flex items-center gap-2 text-sm">
        <Spinner /> Loading contingents
      </section>
    )
  }
  if (!resources.data || !budgets.data || !phases.data) {
    return (
      <section className="space-y-3">
        <Alert variant="destructive">Unable to load contingents.</Alert>
        <Button variant="outline" disabled={fetching} onClick={refetch}>
          {fetching ? <Spinner /> : <RefreshCw />} Try again
        </Button>
      </section>
    )
  }

  return (
    <div className="space-y-4">
      {failed && (
        <Alert variant="destructive">
          Unable to refresh contingents. Your unsaved values are kept.{' '}
          <Button variant="outline" disabled={fetching} onClick={refetch}>
            <RefreshCw /> Retry
          </Button>
        </Alert>
      )}
      <Content
        title={title}
        providerId={provider.id}
        data={{
          resources: resources.data,
          budgets: budgets.data,
          phases: phases.data,
        }}
      >
        {children}
      </Content>
    </div>
  )
}
