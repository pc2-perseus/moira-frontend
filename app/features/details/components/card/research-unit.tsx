import type { BetreiberStandortRead, ResearchUnitRead } from '@/lib/api'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import Cid from '@/features/cid/components'

export default function ResearchUnit({
  unit,
  provider,
}: {
  unit: ResearchUnitRead
  provider: BetreiberStandortRead | undefined
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Overview</CardTitle>
      </CardHeader>
      <CardContent>
        <dl className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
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
            <dd className="mt-1 text-sm font-medium">Research unit</dd>
          </div>
          <div>
            <dt className="text-muted-foreground text-xs">CID</dt>
            <dd className="mt-1 flex flex-wrap items-center gap-2 text-sm font-medium">
              {provider ? (
                <Cid
                  key={`${unit.id}:${provider.id}`}
                  unitId={unit.id}
                  provider={provider}
                />
              ) : (
                <span className="text-muted-foreground">
                  No provider selected
                </span>
              )}
            </dd>
          </div>
        </dl>
      </CardContent>
    </Card>
  )
}
