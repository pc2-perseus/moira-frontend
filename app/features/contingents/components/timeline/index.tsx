import type { ReactNode } from 'react'
import Item from '@/features/contingents/components/timeline/item.tsx'
import Table from '@/features/contingents/components/table.tsx'
import Row from '@/features/contingents/components/row.tsx'
import { status } from '@/features/contingents/lib/contingents.ts'
import type { AllocationPhase } from '@/features/contingents/types/contingents.ts'

export default function Timeline({
  phases,
  now,
  showWeight,
  children,
}: {
  phases: AllocationPhase[]
  now: number
  showWeight: boolean
  children?: ReactNode
}) {
  if (!phases.length && !children) {
    return (
      <p className="text-muted-foreground text-sm">
        No allocations are available.
      </p>
    )
  }

  return (
    <ol className="ml-2 min-w-0">
      {children}
      {phases.map((phase) => (
        <Item key={phase.start_date} period={phase} state={status(phase, now)}>
          <Table showWeight={showWeight} muted={status(phase, now) === 'Past'}>
            {phase.rows.map((row) => (
              <Row key={row.budget.id} row={row} showWeight={showWeight} />
            ))}
          </Table>
        </Item>
      ))}
    </ol>
  )
}
