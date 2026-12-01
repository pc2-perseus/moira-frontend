import type { ReactNode } from 'react'

export default function Action({ children }: { children: ReactNode }) {
  return (
    <li className="relative min-w-0 border-l pb-7 pl-5 last:border-transparent last:pb-0 sm:pl-7">
      <span className="border-background bg-primary ring-primary/30 absolute top-2 -left-1.5 size-3 rounded-full border-2 ring-2" />
      <div className="flex flex-wrap items-center gap-2">{children}</div>
    </li>
  )
}
