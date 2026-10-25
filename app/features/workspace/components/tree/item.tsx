import { useState, type ReactNode } from 'react'
import { ChevronDown, ChevronRight, type LucideIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import useNbs from '@/features/workspace/hooks/useNbs'
import useSelect from '@/features/workspace/hooks/useSelect'
import type {
  Site as SiteNode,
  Organization as OrganizationNode,
} from '@/features/workspace/lib/units'
import type { ResearchUnitRead } from '@/lib/api'
import { cn } from '@/lib/utils'

type Props = {
  unit: SiteNode | OrganizationNode | ResearchUnitRead
  icon: LucideIcon
  filtering?: boolean
  children?: ReactNode
}

export default function Item({ unit, icon: Icon, filtering, children }: Props) {
  const { selected } = useNbs()
  const select = useSelect()
  const [expanded, setExpanded] = useState(true)
  const open = filtering || expanded

  return (
    <li>
      <div
        className={cn(
          'hover:bg-sidebar-accent flex items-center rounded-lg',
          selected === unit &&
            'bg-sidebar-accent text-sidebar-accent-foreground',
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
        {children && (
          <Button
            variant="ghost"
            size="icon-xs"
            disabled={filtering}
            onClick={() => setExpanded(!open)}
            className="mr-1 shrink-0"
          >
            {open ? <ChevronDown /> : <ChevronRight />}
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
