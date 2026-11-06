import type { ReactNode } from 'react'

export default function Table({ children }: { children: ReactNode }) {
  return (
    <div className="bg-card text-card-foreground overflow-hidden rounded-xl border">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-muted/50 text-muted-foreground border-b text-xs">
            <tr>
              <th className="px-5 py-3 font-medium">Resource</th>
              <th className="px-5 py-3 text-right font-medium">Weight</th>
            </tr>
          </thead>
          <tbody className="divide-y">{children}</tbody>
        </table>
      </div>
    </div>
  )
}
