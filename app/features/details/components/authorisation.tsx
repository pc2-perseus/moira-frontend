import type { ReactNode } from 'react'

export default function Authorisation({
  value,
  children,
}: {
  value: string | null
  children?: ReactNode
}) {
  return (
    <div>
      <dt className="text-muted-foreground text-xs">Authorised project ID</dt>
      <dd className="mt-1 flex flex-wrap items-center gap-2 text-sm font-medium">
        {value ?? '–'}
        {children}
      </dd>
    </div>
  )
}
