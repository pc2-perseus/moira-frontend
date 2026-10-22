import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import useDetails from '@/features/workspace/hooks/useDetails'

export default function Overview() {
  const { unit, kind } = useDetails()

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Overview</CardTitle>
      </CardHeader>
      <CardContent>
        <dl className="grid gap-6 sm:grid-cols-3">
          <div>
            <dt className="text-muted-foreground text-xs">Name</dt>
            <dd className="mt-1 text-sm font-medium">{unit.name}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground text-xs">Short code</dt>
            <dd className="mt-1 text-sm font-medium">{unit.short_code}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground text-xs">Type</dt>
            <dd className="mt-1 text-sm font-medium">{kind}</dd>
          </div>
        </dl>
      </CardContent>
    </Card>
  )
}
