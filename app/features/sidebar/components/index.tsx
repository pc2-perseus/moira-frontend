import {
  Sidebar as Panel,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarSeparator,
  SidebarTrigger,
} from '@/components/ui/sidebar.tsx'
import Profile from '@/features/sidebar/components/profile.tsx'
import Tree from '@/features/tree/components'

export default function Sidebar() {
  return (
    <Panel className="border-sidebar-border">
      <SidebarHeader className="p-4 pb-3">
        <div className="flex items-center justify-between gap-3 px-1">
          <span className="text-sm font-semibold">Workspace</span>
          <SidebarTrigger />
        </div>
      </SidebarHeader>

      <SidebarContent className="px-2 py-1">
        <Tree />
      </SidebarContent>

      <SidebarSeparator />
      <SidebarFooter className="p-2">
        <Profile />
      </SidebarFooter>
    </Panel>
  )
}
