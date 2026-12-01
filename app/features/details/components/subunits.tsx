import { Building2, ChevronRight, UsersRound } from 'lucide-react'
import { Link } from 'react-router'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Spinner } from '@/components/ui/spinner'
import useOrganizationUnits from '@/hooks/query/useOrganizationUnits'
import useResearchUnits from '@/hooks/query/useResearchUnits'

export default function Subunits({
  siteId,
  parentId,
}: {
  siteId: number
  parentId: number | null
}) {
  const organizationUnits = useOrganizationUnits(siteId)
  const researchUnits = useResearchUnits(siteId)
  if (organizationUnits.isPending || researchUnits.isPending) {
    return (
      <p className="text-muted-foreground flex items-center gap-2 text-sm">
        <Spinner /> Loading subunits
      </p>
    )
  }
  if (organizationUnits.isError || researchUnits.isError) {
    return (
      <div className="space-y-2">
        <p>Unable to load subunits.</p>
        <Button
          variant="outline"
          onClick={() => {
            void organizationUnits.refetch()
            void researchUnits.refetch()
          }}
        >
          Retry
        </Button>
      </div>
    )
  }
  const organizationUnitIds = new Set(
    organizationUnits.data.map((unit) => unit.id),
  )
  function matchesParent(parent: number | null) {
    if (parentId !== null) {
      return parent === parentId
    }

    return parent === null || !organizationUnitIds.has(parent)
  }
  const entries = [
    ...organizationUnits.data
      .filter((child) => matchesParent(child.parent_id))
      .map((record) => ({
        record,
        to: '/organization-unit/' + record.id,
        icon: Building2,
      })),
    ...researchUnits.data
      .filter((child) => matchesParent(child.parent_id))
      .map((record) => ({
        record,
        to: '/research-unit/' + record.id,
        icon: UsersRound,
      })),
  ].sort(
    (a, b) =>
      a.record.name.localeCompare(b.record.name) || a.record.id - b.record.id,
  )

  return (
    <section className="space-y-4">
      <div className="flex items-center gap-2">
        <h2 className="text-sm font-semibold">Subunits</h2>
        <Badge variant="outline" className="bg-secondary border-0">
          {entries.length}
        </Badge>
      </div>
      {entries.length ? (
        <div className="grid gap-3 sm:grid-cols-2">
          {entries.map((child) => (
            <Link
              key={child.to}
              to={child.to}
              className="bg-card hover:bg-accent focus-visible:ring-ring flex items-center gap-3 rounded-xl border p-4 text-left outline-none focus-visible:ring-2"
            >
              <child.icon className="text-muted-foreground size-4 shrink-0" />
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-medium">
                  {child.record.name}
                </span>
                <span className="text-muted-foreground mt-1 block text-xs">
                  {child.record.short_code}
                </span>
              </span>
              <ChevronRight className="text-muted-foreground size-4" />
            </Link>
          ))}
        </div>
      ) : (
        <p className="text-muted-foreground rounded-xl border border-dashed p-6 text-sm">
          No subunits have been added yet.
        </p>
      )}
    </section>
  )
}
