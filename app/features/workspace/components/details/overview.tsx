import { Pencil } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import useEditorStore from '@/features/workspace/hooks/useEditorStore'
import useDetails from '@/features/workspace/hooks/useDetails'
import { isOrganization, isSite } from '@/features/workspace/lib/units'

export default function Overview() {
  const { unit, kind } = useDetails()
  const setEditor = useEditorStore((state) => state.setEditor)

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Overview</CardTitle>
      </CardHeader>
      <CardContent>
        <dl className="grid gap-6 sm:grid-cols-4">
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
          {(isSite(unit) || isOrganization(unit)) && (
            <div>
              <dt className="text-muted-foreground text-xs">
                Authorised project ID
              </dt>
              <dd className="mt-1 flex items-center gap-2 text-sm font-medium">
                {unit.authorised_project_id ?? '-'}
                {isSite(unit) && (
                  <Button
                    variant="outline"
                    size="xs"
                    onClick={() =>
                      setEditor({ mode: 'authorisation', site: unit })
                    }
                  >
                    <Pencil />
                    {unit.authorised_project_id ? 'Change' : 'Set'}
                  </Button>
                )}
              </dd>
            </div>
          )}
        </dl>
      </CardContent>
    </Card>
  )
}
