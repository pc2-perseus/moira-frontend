import type { ReactNode } from 'react'
import { cn } from '@/lib/utils.ts'

export default function Table({
  children,
  showWeight = false,
  showPercentage = false,
  muted = false,
}: {
  children: ReactNode
  showWeight?: boolean
  showPercentage?: boolean
  muted?: boolean
}) {
  return (
    <div
      className={cn(
        'bg-card text-card-foreground overflow-hidden rounded-xl border',
        muted && 'bg-muted/40 text-muted-foreground',
      )}
    >
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-muted/50 text-muted-foreground border-b text-xs">
            <tr>
              <th className="px-5 py-3 font-medium">Resource</th>
              {showWeight && (
                <th className="px-5 py-3 text-right font-medium">Weight</th>
              )}
              <th className="px-5 py-3 text-right font-medium">Allocated</th>
              {showPercentage && (
                <th className="w-1 px-5 py-3 text-right font-medium">Share</th>
              )}
            </tr>
          </thead>
          <tbody className="divide-y">{children}</tbody>
        </table>
      </div>
    </div>
  )
}
