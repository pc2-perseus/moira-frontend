import { Pencil } from 'lucide-react'
import type { OrgUnitRead as OrganizationUnitRead } from '@/lib/api'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import Authorization from '@/features/details/components/authorization'
import useAuthorizationStore from '@/features/editor/hooks/organization-unit/useAuthorizationStore'

export default function OrganizationUnit({
  unit,
}: {
  unit: OrganizationUnitRead
}) {
  const edit = useAuthorizationStore((state) => state.setEditor)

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
            <dd className="mt-1 text-sm font-medium">Organization unit</dd>
          </div>
          <Authorization value={unit.authorized_group_id}>
            <Button variant="outline" size="xs" onClick={() => edit(unit)}>
              <Pencil />
              {unit.authorized_group_id ? 'Change' : 'Set'}
            </Button>
          </Authorization>
        </dl>
      </CardContent>
    </Card>
  )
}
