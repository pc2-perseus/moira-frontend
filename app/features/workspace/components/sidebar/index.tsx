import {
  Sidebar as Panel,
  SidebarFooter,
  SidebarHeader,
  SidebarSeparator,
  SidebarTrigger,
} from '@/components/ui/sidebar'
import Profile from '@/features/workspace/components/sidebar/profile'
import Units from '@/features/workspace/components/sidebar/units'

export default function Sidebar() {
  return (
    <Panel className="border-sidebar-border">
      <SidebarHeader className="p-4 pb-3">
        <div className="flex items-center justify-between gap-3 px-1">
          <span className="text-sm font-semibold">Workspace</span>
          <SidebarTrigger />
        </div>
      </SidebarHeader>
      <Units />
      <SidebarSeparator />
      <SidebarFooter className="p-2">
        <Profile />
      </SidebarFooter>
    </Panel>
  )
}
