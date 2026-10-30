import { RefreshCw } from 'lucide-react'
import { Alert } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Spinner } from '@/components/ui/spinner'
import Editor from '@/features/workspace/components/contingents/editor'
import useContingents from '@/features/workspace/hooks/useContingents'
import useDetails from '@/features/workspace/hooks/useDetails'
import { isSite } from '@/features/workspace/lib/units'
import type { Site } from '@/features/workspace/types/units'

export default function Contingents() {
  const { unit, ancestors } = useDetails()
  const site = (isSite(unit) ? unit : ancestors[0]) as Site
  const query = useContingents(site.id)

  if (query.isPending) {
    return (
      <section className="text-muted-foreground flex items-center gap-2 text-sm">
        <Spinner /> Loading contingents
      </section>
    )
  }
  if (!query.data) {
    return (
      <section className="space-y-3">
        <Alert variant="destructive">Unable to load contingents.</Alert>
        <Button
          variant="outline"
          disabled={query.isFetching}
          onClick={() => void query.refetch()}
        >
          {query.isFetching ? <Spinner /> : <RefreshCw />} Try again
        </Button>
      </section>
    )
  }

  return (
    <div className="space-y-4">
      {query.isError && (
        <Alert variant="destructive">
          Unable to refresh contingents. Your unsaved values are kept.{' '}
          <Button
            variant="outline"
            disabled={query.isFetching}
            onClick={() => void query.refetch()}
          >
            <RefreshCw /> Retry
          </Button>
        </Alert>
      )}
      <Editor unit={unit} site={site} data={query.data} />
    </div>
  )
}
