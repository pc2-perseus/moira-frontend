import { Building2, ChevronRight, Landmark, UsersRound } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import useEditorStore from '@/features/workspace/hooks/useEditorStore'
import useDetails from '@/features/workspace/hooks/useDetails'
import { key, isSite, isOrganization } from '@/features/workspace/lib/units'

export default function Header() {
  const setEditor = useEditorStore((state) => state.setEditor)
  const { unit, ancestors, select } = useDetails()
  const Icon = isSite(unit)
    ? Landmark
    : isOrganization(unit)
      ? Building2
      : UsersRound

  return (
    <>
      {ancestors.length > 0 && (
        <nav>
          <ol className="text-muted-foreground flex flex-wrap items-center gap-2 text-xs">
            {ancestors.map((ancestor) => (
              <li key={key(ancestor)} className="flex items-center gap-2">
                <button
                  type="button"
                  className="hover:text-foreground rounded outline-none focus-visible:ring-2"
                  onClick={() => select(ancestor)}
                >
                  {ancestor.name}
                </button>
                <ChevronRight className="size-3" />
              </li>
            ))}
            <li>{unit.name}</li>
          </ol>
        </nav>
      )}
      <div className="flex flex-wrap items-start gap-4">
        <div className="bg-secondary text-primary flex size-12 shrink-0 items-center justify-center rounded-xl">
          <Icon className="size-6" />
        </div>
        <div className="min-w-0 space-y-2">
          <h1 className="text-2xl font-semibold tracking-tight break-words md:text-3xl">
            {unit.name}
          </h1>
          <Badge variant="outline">{unit.short_code}</Badge>
        </div>
        {!isSite(unit) && (
          <div className="ml-auto flex shrink-0 gap-2">
            <Button
              variant="outline"
              onClick={() =>
                setEditor({
                  mode: 'edit',
                  unit,
                  parent: ancestors[ancestors.length - 1]!,
                })
              }
            >
              Edit
            </Button>
            <Button
              variant="destructive"
              onClick={() =>
                setEditor({
                  mode: 'delete',
                  unit,
                  parent: ancestors[ancestors.length - 1]!,
                })
              }
            >
              Delete
            </Button>
          </div>
        )}
      </div>
    </>
  )
}
