import type { ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'

export default function Status({
  icon: Icon,
  title,
  description,
  children,
}: {
  icon: LucideIcon
  title: string
  description: string
  children: ReactNode
}) {
  return (
    <section className="flex min-h-svh items-center justify-center px-6 py-20">
      <div className="w-full max-w-md text-center">
        <Icon
          className="text-muted-foreground/70 mx-auto mb-8 size-20 sm:size-24"
          strokeWidth={1.25}
        />
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          {title}
        </h1>
        <p className="text-muted-foreground mt-3 text-sm leading-6">
          {description}
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          {children}
        </div>
      </div>
    </section>
  )
}
