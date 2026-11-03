import type { ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'
import { Badge } from '@/components/ui/badge'

export default function Header({
  name,
  shortCode,
  icon: Icon,
  children,
}: {
  name: string
  shortCode: string
  icon: LucideIcon
  children?: ReactNode
}) {
  return (
    <div className="flex flex-wrap items-start gap-4">
      <div className="bg-secondary text-primary flex size-12 shrink-0 items-center justify-center rounded-xl">
        <Icon className="size-6" />
      </div>
      <div className="min-w-0 space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight wrap-break-word md:text-3xl">
          {name}
        </h1>
        <Badge variant="outline">{shortCode}</Badge>
      </div>
      {children}
    </div>
  )
}
