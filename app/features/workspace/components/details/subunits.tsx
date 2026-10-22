import { Building2, ChevronRight, UsersRound } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import useDetails from '@/features/workspace/hooks/useDetails'
import { children, key, isOrganization } from '@/features/workspace/lib/units'

export default function Subunits() {
  const { unit, select } = useDetails()
  const entries = children(unit)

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
            <button
              key={key(child)}
              type="button"
              onClick={() => select(child)}
              className="bg-card hover:bg-accent focus-visible:ring-ring flex items-center gap-3 rounded-xl border p-4 text-left outline-none focus-visible:ring-2"
            >
              {isOrganization(child) ? (
                <Building2 className="text-muted-foreground size-4 shrink-0" />
              ) : (
                <UsersRound className="text-muted-foreground size-4 shrink-0" />
              )}
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-medium">
                  {child.name}
                </span>
                <span className="text-muted-foreground mt-1 block text-xs">
                  {child.short_code}
                </span>
              </span>
              <ChevronRight className="text-muted-foreground size-4" />
            </button>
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
