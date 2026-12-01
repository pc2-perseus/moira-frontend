import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { ChevronDown, ChevronRight, type LucideIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useSidebar } from '@/components/ui/sidebar'
import { cn } from '@/lib/utils'

type Props = {
  name: string
  to: string
  icon: LucideIcon
  iconClassName?: string
  isOpen?: boolean
  onToggleOpen?: () => void
  isSelected: boolean
  actions?: ReactNode
  children?: ReactNode
}

export default function Item({
  name,
  to,
  icon: Icon,
  iconClassName,
  isOpen = true,
  onToggleOpen,
  isSelected,
  actions,
  children,
}: Props) {
  const { setOpenMobile } = useSidebar()

  return (
    <li>
      <div
        className={cn(
          'hover:bg-sidebar-accent flex items-center rounded-lg',
          isSelected && 'bg-sidebar-accent text-sidebar-accent-foreground',
        )}
      >
        {onToggleOpen && (
          <Button
            type="button"
            variant="ghost"
            size="icon-xs"
            onClick={onToggleOpen}
            className="ml-2 shrink-0"
          >
            {isOpen ? <ChevronDown /> : <ChevronRight />}
            <span className="sr-only">
              {isOpen ? 'Collapse' : 'Expand'} {name}
            </span>
          </Button>
        )}
        <Link
          to={to}
          onClick={() => setOpenMobile(false)}
          className="focus-visible:ring-sidebar-ring flex min-w-0 flex-1 items-center gap-2 rounded-lg px-2 py-2 text-left text-sm outline-none focus-visible:ring-2"
        >
          <Icon
            className={cn(
              'text-muted-foreground size-4 shrink-0',
              iconClassName,
            )}
          />
          <span className="truncate" title={name}>
            {name}
          </span>
        </Link>
        {actions}
      </div>
      {isOpen && children && (
        <div className="border-sidebar-border ml-4 border-l pl-2">
          <ul className="space-y-0.5">{children}</ul>
        </div>
      )}
    </li>
  )
}
