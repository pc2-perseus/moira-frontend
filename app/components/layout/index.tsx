import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router'
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar'
import Sidebar from '@/features/sidebar/components'
import Toggle from '@/features/sidebar/components/toggle'
import Dialogs from '@/features/editor/components'
import useCollapseStore from '@/features/tree/hooks/useCollapseStore'

export default function Layout() {
  const location = useLocation()
  const resetCollapse = useCollapseStore((state) => state.reset)
  useEffect(() => () => resetCollapse(), [resetCollapse])

  return (
    <SidebarProvider>
      <Sidebar />
      <SidebarInset>
        <Toggle />
        <div key={location.pathname} className="min-w-0 flex-1">
          <Outlet />
        </div>
      </SidebarInset>
      <Dialogs key={location.pathname} />
    </SidebarProvider>
  )
}
