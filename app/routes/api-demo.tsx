import { SystemStatusCard } from '@/features/system-status/system-status-card'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export function meta() {
  return [{ title: 'Moira | API demo' }]
}

export default function ApiDemo() {
  return (
    <div className="mx-auto max-w-5xl space-y-8 px-5 py-10 sm:px-8">
      <div className="space-y-3">
        <h1 className="text-3xl font-semibold tracking-tight">API demo</h1>
        <p className="text-muted-foreground">
          A working example of the server-state pipeline.
        </p>
      </div>
      <SystemStatusCard />
      <Card className="max-w-lg">
        <CardHeader>
          <CardTitle className="text-base">Request flow</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground text-sm leading-relaxed">
            Component → feature query hook → API function → mock data or
            generated SDK using the shared Axios instance. React Query handles
            loading, caching, retries and refetching.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
