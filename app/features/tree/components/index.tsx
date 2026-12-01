import Site from '@/features/tree/components/site'
import useSites from '@/hooks/query/useSites'
import Skeleton from '@/features/tree/components/skeleton'
import { Button } from '@/components/ui/button'

export default function Tree() {
  const query = useSites()
  if (query.isPending) {
    return <Skeleton />
  }
  if (query.isError) {
    return (
      <div className="space-y-3 px-3 py-6">
        <p className="text-sm">Unable to load sites.</p>
        <Button variant="outline" onClick={() => void query.refetch()}>
          Try again
        </Button>
      </div>
    )
  }

  return (
    <nav>
      <ul className="space-y-0.5">
        {query.data.map((site) => (
          <Site key={site.id} site={site} />
        ))}
      </ul>
      {!query.data.length && (
        <p className="text-muted-foreground px-3 py-6 text-sm">
          No sites are available for your account.
        </p>
      )}
    </nav>
  )
}
