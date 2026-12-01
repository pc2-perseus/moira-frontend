import { Server } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Spinner } from '@/components/ui/spinner'
import useProviders from '@/hooks/query/useProviders'

export default function Providers({ siteId }: { siteId: number }) {
  const query = useProviders(siteId)
  if (query.isPending) {
    return (
      <p className="text-muted-foreground flex items-center gap-2 text-sm">
        <Spinner /> Loading providers
      </p>
    )
  }
  if (query.isError) {
    return (
      <div className="space-y-2">
        <p>Unable to load providers.</p>
        <Button variant="outline" onClick={() => void query.refetch()}>
          Retry
        </Button>
      </div>
    )
  }

  return (
    <section className="space-y-4">
      <h2 className="text-sm font-semibold">Your providers</h2>
      {query.data.length ? (
        <div className="grid gap-3 sm:grid-cols-2">
          {query.data.map((provider) => (
            <div
              key={provider.id}
              className="bg-card flex items-center gap-3 rounded-xl border p-4"
            >
              <Server className="text-muted-foreground size-4 shrink-0" />
              <div>
                <p className="text-sm font-medium">{provider.name}</p>
                <p className="text-muted-foreground mt-1 text-xs">
                  {provider.short_code}
                </p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-muted-foreground text-sm">
          No providers are available for your account.
        </p>
      )}
    </section>
  )
}
