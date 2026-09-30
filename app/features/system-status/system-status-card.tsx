import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { normalizeApiError } from '@/lib/api/errors'
import { useSystemStatus } from './queries'

export function SystemStatusCard() {
  const { data, isPending, isError, error, isFetching, refetch } =
    useSystemStatus()

  return (
    <Card className="w-full max-w-lg">
      <CardHeader>
        <div className="flex items-center justify-between gap-3">
          <CardTitle>System status</CardTitle>
          {data && (
            <Badge variant={data.status === 'ok' ? 'default' : 'destructive'}>
              {data.status}
            </Badge>
          )}
        </div>
        <CardDescription>
          Current health of the connected service
        </CardDescription>
      </CardHeader>
      <CardContent aria-live="polite">
        {isPending ? (
          <div
            role="status"
            aria-label="Loading system status"
            className="space-y-2"
          >
            <Skeleton className="h-5 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
          </div>
        ) : isError ? (
          <Alert variant="destructive">
            <AlertTitle>Could not load system status</AlertTitle>
            <AlertDescription>
              {normalizeApiError(error).message}
            </AlertDescription>
          </Alert>
        ) : (
          <p className="text-sm break-words">
            {data.service || 'No service name provided.'}
          </p>
        )}
      </CardContent>
      <CardFooter>
        <Button
          type="button"
          variant="outline"
          onClick={() => void refetch()}
          disabled={isFetching}
        >
          {isFetching ? 'Refreshing…' : 'Refresh'}
        </Button>
      </CardFooter>
    </Card>
  )
}
