import { Search } from 'lucide-react'
import { useShallow } from 'zustand/react/shallow'
import { Button } from '@/components/ui/button'
import {
  SidebarContent,
  SidebarHeader,
  SidebarInput,
} from '@/components/ui/sidebar'
import Tree from '@/features/workspace/components/tree'
import Skeleton from '@/features/workspace/components/tree/skeleton'
import useFilterStore from '@/features/workspace/hooks/useFilterStore'
import useHierarchy from '@/features/workspace/hooks/useHierarchy'
import { children, key } from '@/features/workspace/lib/units'
import type {
  Site as SiteNode,
  Organization as OrganizationNode,
} from '@/features/workspace/types/units'
import type { ResearchUnitRead } from '@/lib/api'

export default function Units() {
  const nbs = useHierarchy()
  const units = nbs.data ?? []
  const { filter, setFilter } = useFilterStore(
    useShallow((state) => ({
      filter: state.filter,
      setFilter: state.setFilter,
    })),
  )
  const query = filter.trim().toLocaleLowerCase()

  const visible = new Set<string>()

  function match(
    unit: SiteNode | OrganizationNode | ResearchUnitRead,
    include = false,
  ): boolean {
    const self =
      include ||
      !query ||
      `${unit.name} ${unit.short_code}`.toLocaleLowerCase().includes(query)
    let found = self
    for (const child of children(unit)) {
      if (match(child, self)) found = true
    }
    if (found) visible.add(key(unit))

    return found
  }

  const roots = units.filter((unit) => match(unit))

  return (
    <>
      <SidebarHeader className="p-4 pt-0">
        <div className="relative space-y-3">
          <Search className="text-muted-foreground pointer-events-none absolute top-2.5 left-3 size-4" />
          <SidebarInput
            placeholder="Filter contingents…"
            disabled={!units.length}
            value={filter}
            onChange={(event) => setFilter(event.target.value)}
            className="bg-background h-9 pl-9"
          />
        </div>
      </SidebarHeader>
      <SidebarContent className="px-2 py-1">
        <nav>
          {nbs.isPending ? (
            <Skeleton />
          ) : nbs.error ? (
            <div className="space-y-3 px-3 py-6">
              <p className="text-sm">Unable to load NBS.</p>
              <Button variant="outline" onClick={() => void nbs.refetch()}>
                Try again
              </Button>
            </div>
          ) : !roots.length ? (
            <p className="text-muted-foreground px-3 py-6 text-sm">
              {query ? 'No matching contingents.' : 'No NBS available.'}
            </p>
          ) : (
            <Tree units={roots} visible={visible} filtering={Boolean(query)} />
          )}
        </nav>
      </SidebarContent>
    </>
  )
}
