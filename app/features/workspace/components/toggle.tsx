import { SidebarTrigger, useSidebar } from '@/components/ui/sidebar'

export default function Toggle() {
  const { open, isMobile } = useSidebar()
  if (open && !isMobile) {
    return null
  }

  return (
    <SidebarTrigger className="bg-background fixed top-4 left-4 z-20 size-9 border shadow-sm" />
  )
}
