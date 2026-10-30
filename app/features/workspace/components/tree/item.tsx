import { type ReactNode } from 'react'
import { useShallow } from 'zustand/react/shallow'
import { ChevronDown, ChevronRight, Plus, type LucideIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import useSelectStore from '@/features/workspace/hooks/useSelectStore'
import useEditorStore from '@/features/workspace/hooks/useEditorStore'
import useCollapseStore from '@/features/workspace/hooks/useCollapseStore'
import useSelect from '@/features/workspace/hooks/useSelect'
import type {
  Site as SiteNode,
  Organization as OrganizationNode,
} from '@/features/workspace/types/units'
import type { ResearchUnitRead } from '@/lib/api'
import { cn } from '@/lib/utils'
import { isSite, isOrganization, key } from '@/features/workspace/lib/units'
import { useSidebar } from '@/components/ui/sidebar'

type Props = {
  unit: SiteNode | OrganizationNode | ResearchUnitRead
  icon: LucideIcon
  filtering?: boolean
  defaultSelected?: boolean
  children?: ReactNode
}

export default function Item({
  unit,
  icon: Icon,
  filtering,
  defaultSelected = false,
  children,
}: Props) {
  const id = key(unit)
  const selected = useSelectStore((state) =>
    state.selection === null ? defaultSelected : state.selection === id,
  )
  const setEditor = useEditorStore((state) => state.setEditor)
  const { collapsed, toggleUnit } = useCollapseStore(
    useShallow((state) => ({
      collapsed: state.collapsed.has(id),
      toggleUnit: state.toggleUnit,
    })),
  )
  const { setOpenMobile } = useSidebar()
  const select = useSelect()
  const open = filtering || !collapsed

  return (
    <li>
      <div
        className={cn(
          'hover:bg-sidebar-accent flex items-center rounded-lg',
          selected && 'bg-sidebar-accent text-sidebar-accent-foreground',
        )}
      >
        <button
          type="button"
          onClick={() => select(unit)}
          className="focus-visible:ring-sidebar-ring flex min-w-0 flex-1 items-center gap-2 rounded-lg px-2 py-2 text-left text-sm outline-none focus-visible:ring-2"
        >
          <Icon className="text-muted-foreground size-4 shrink-0" />
          <span className="truncate" title={unit.name}>
            {unit.name}
          </span>
        </button>
        {(isSite(unit) || isOrganization(unit)) && (
          <Button
            variant="ghost"
            size="icon-xs"
            className="mr-1 shrink-0"
            onClick={() => {
              setEditor({ mode: 'create', parent: unit })
              setOpenMobile(false)
            }}
          >
            <Plus />
            <span className="sr-only">Add unit to {unit.name}</span>
          </Button>
        )}
        {children && (
          <Button
            variant="ghost"
            size="icon-xs"
            disabled={filtering}
            onClick={() => toggleUnit(unit)}
            className="mr-1 shrink-0"
          >
            {open ? <ChevronDown /> : <ChevronRight />}
            <span className="sr-only">
              {open ? 'Collapse' : 'Expand'} {unit.name}
            </span>
          </Button>
        )}
      </div>
      {open && children && (
        <div className="border-sidebar-border ml-4 border-l pl-2">
          <ul className="space-y-0.5">{children}</ul>
        </div>
      )}
    </li>
  )
}
