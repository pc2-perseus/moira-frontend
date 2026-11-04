import type { ReactNode } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { cn } from '@/lib/utils'

export default function Overview({
  name,
  shortCode,
  type,
  children,
}: {
  name: string
  shortCode: string
  type: string
  children?: ReactNode
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Overview</CardTitle>
      </CardHeader>
      <CardContent>
        <dl
          className={cn(
            'grid gap-6 sm:grid-cols-3',
            children && 'sm:grid-cols-2 xl:grid-cols-4',
          )}
        >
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
          {children}
        </dl>
      </CardContent>
    </Card>
  )
}
