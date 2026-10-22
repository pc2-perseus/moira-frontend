import type { ReactNode } from 'react'
import { useSidebar } from '@/components/ui/sidebar'
import Header from '@/features/workspace/components/details/header'
import Overview from '@/features/workspace/components/details/overview'
import { cn } from '@/lib/utils'

export default function Layout({ children }: { children: ReactNode }) {
  const { open, isMobile } = useSidebar()

  return (
    <div
      className={cn(
        'mx-auto w-full max-w-5xl min-w-0 space-y-8 px-6 pt-20 pb-10 md:px-10',
        open && !isMobile && 'md:pt-10',
      )}
    >
      <Header />
      <Overview />
      {children}
    </div>
  )
}
