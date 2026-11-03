import { Skeleton as Placeholder } from '@/components/ui/skeleton.tsx'
import { cn } from '@/lib/utils.ts'

export default function Skeleton() {
  return (
    <div className="space-y-1 px-2 py-1">
      {['w-44', 'ml-4 w-36', 'ml-8 w-28', 'ml-4 w-32'].map((className) => (
        <div
          key={className}
          className={cn('flex h-9 items-center gap-2', className)}
        >
          <Placeholder className="size-4 shrink-0 rounded" />
          <Placeholder className="h-3 flex-1" />
        </div>
      ))}
    </div>
  )
}
