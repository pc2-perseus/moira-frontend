import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export default function Overview({
  name,
  shortCode,
  type,
}: {
  name: string
  shortCode: string
  type: string
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Overview</CardTitle>
      </CardHeader>
      <CardContent>
        <dl className="grid gap-6 sm:grid-cols-3">
          <div>
            <dt className="text-muted-foreground text-xs">Name</dt>
            <dd className="mt-1 text-sm font-medium">{name}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground text-xs">Short code</dt>
            <dd className="mt-1 text-sm font-medium">{shortCode}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground text-xs">Type</dt>
            <dd className="mt-1 text-sm font-medium">{type}</dd>
          </div>
        </dl>
      </CardContent>
    </Card>
  )
}
