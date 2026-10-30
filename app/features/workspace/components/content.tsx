import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar'
import Sidebar from '@/features/workspace/components/sidebar'
import Details from '@/features/workspace/components/details'
import Empty from '@/features/workspace/components/empty'
import Toggle from '@/features/workspace/components/toggle'
import useWorkspace from '@/features/workspace/hooks/useWorkspace'
import Editor from '@/features/workspace/components/editor'

export default function Content() {
  const nbs = useWorkspace()
  const { selected } = nbs

  return (
    <SidebarProvider>
      <Editor />
      <Sidebar />
      <SidebarInset>
        <Toggle />
        {!nbs.isPending && !nbs.error && selected ? (
          <Details />
        ) : !nbs.isPending && !nbs.error && !nbs.units.length ? (
          <Empty
            title="You have no NBS access"
            description="No NBS from your staff entitlements is available in Moira."
          />
        ) : (
          <Empty />
        )}
      </SidebarInset>
    </SidebarProvider>
  )
}
