import type { ReactNode } from 'react'
import { ChevronRight } from 'lucide-react'
import { Badge } from '@/components/ui/badge.tsx'
import { date, type status } from '@/features/contingents/lib/contingents.ts'
import type { AllocationPhase } from '@/features/contingents/types/contingents.ts'
import { cn } from '@/lib/utils.ts'

export default function Item({
  period,
  state,
  children,
}: {
  period?: Pick<AllocationPhase, 'start_date' | 'end_date'>
  state: ReturnType<typeof status> | 'Draft'
  children: ReactNode
}) {
  const heading = (
    <div className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-2">
      <h3 className="text-sm font-medium tabular-nums">
        {period ? (
          <>
            <time dateTime={period.start_date}>{date(period.start_date)}</time>
            {' – '}
            <time dateTime={period.end_date}>{date(period.end_date)}</time>
          </>
        ) : (
          'New phase'
        )}
      </h3>
      <Badge
        variant="outline"
        className={cn(
          'text-muted-foreground',
          state === 'Current' &&
            'border-green-500/30 bg-green-500/10 text-green-700 dark:text-green-300',
          state === 'Scheduled' &&
            'border-blue-500/30 bg-blue-500/10 text-blue-700 dark:text-blue-300',
          state === 'Draft' && 'border-primary/30 bg-primary/10 text-primary',
        )}
      >
        {state === 'Scheduled' ? 'Future' : state}
      </Badge>
    </div>
  )
  const content = <div className="pt-4">{children}</div>

  return (
    <li
      className={cn(
        'relative min-w-0 border-l pb-7 pl-5 last:border-transparent last:pb-0 sm:pl-7',
        state === 'Draft' &&
          'motion-safe:animate-in motion-safe:fade-in-0 motion-safe:slide-in-from-top-2 duration-200 ease-out',
      )}
    >
      <span
        className={cn(
          'border-background bg-muted-foreground ring-border absolute top-1.5 -left-1.5 size-3 rounded-full border-2 ring-2',
          state === 'Current' && 'bg-green-600 ring-green-500/30',
          state === 'Scheduled' && 'bg-blue-500 ring-blue-500/30',
          state === 'Draft' && 'bg-primary ring-primary/30',
        )}
      />
      {state === 'Past' ? (
        <details className="group text-muted-foreground">
          <summary className="hover:text-foreground flex cursor-pointer list-none items-center justify-between gap-3 rounded-sm [&::-webkit-details-marker]:hidden">
            {heading}
            <ChevronRight className="size-4 shrink-0 transition-transform group-open:rotate-90" />
          </summary>
          {content}
        </details>
      ) : (
        <>
          {heading}
          {content}
        </>
      )}
    </li>
  )
}
