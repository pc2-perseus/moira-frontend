import { useState, type CSSProperties } from 'react'
import { Link, useLocation } from 'react-router'
import {
  ChevronRightIcon,
  FlaskConicalIcon,
  LayoutDashboardIcon,
  LogInIcon,
} from 'lucide-react'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarProvider,
  SidebarSeparator,
  SidebarTrigger,
  useSidebar,
} from '@/components/ui/sidebar'
import { Skeleton } from '@/components/ui/skeleton'
import { normalizeApiError } from '@/lib/api/errors'
import {
  allocationFor,
  reportedUsage,
  type ContingentNode,
  type Workspace,
} from './demo-api'
import { useWorkspace } from './queries'

const formatAmount = (value: number) =>
  new Intl.NumberFormat('en-GB', { maximumFractionDigits: 0 }).format(value)

function Hierarchy({
  workspace,
  selectedId,
  onSelect,
}: {
  workspace: Workspace
  selectedId: string
  onSelect: (id: string) => void
}) {
  const [expanded, setExpanded] = useState(() => new Set(['root']))

  function toggle(id: string) {
    setExpanded((current) => {
      const next = new Set(current)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const { setOpenMobile } = useSidebar()

  function branch(node: ContingentNode) {
    const children = workspace.nodes.filter((item) => item.parentId === node.id)
    const isExpanded = expanded.has(node.id)

    return (
      <SidebarMenuItem key={node.id}>
        <SidebarMenuButton
          type="button"
          isActive={selectedId === node.id}
          aria-current={selectedId === node.id ? 'page' : undefined}
          onClick={() => {
            onSelect(node.id)
            setOpenMobile(false)
          }}
        >
          <span>{node.name}</span>
        </SidebarMenuButton>
        {children.length > 0 && (
          <SidebarMenuAction
            type="button"
            aria-label={`${isExpanded ? 'Collapse' : 'Expand'} ${node.name}`}
            aria-expanded={isExpanded}
            aria-controls={`children-${node.id}`}
            onClick={() => toggle(node.id)}
          >
            <ChevronRightIcon
              className={isExpanded ? 'rotate-90' : undefined}
            />
          </SidebarMenuAction>
        )}
        {children.length > 0 && (
          <SidebarMenuSub id={`children-${node.id}`} hidden={!isExpanded}>
            {children.map(branch)}
          </SidebarMenuSub>
        )}
      </SidebarMenuItem>
    )
  }

  return (
    <SidebarMenu aria-label="Organization hierarchy">
      {workspace.nodes.filter((node) => !node.parentId).map(branch)}
    </SidebarMenu>
  )
}

function AllocationTable({
  workspace,
  node,
}: {
  workspace: Workspace
  node: ContingentNode
}) {
  return (
    <div className="overflow-x-auto rounded-md border">
      <table className="w-full min-w-[650px] border-collapse text-left text-sm">
        <caption className="sr-only">
          Allocations and usage for {node.name}
        </caption>
        <thead className="bg-muted/50 border-b">
          <tr>
            <th scope="col" className="px-4 py-3 font-medium">
              Operator site
            </th>
            <th scope="col" className="px-4 py-3 text-right font-medium">
              Share of parent
            </th>
            <th scope="col" className="px-4 py-3 text-right font-medium">
              Absolute allocation
            </th>
            <th scope="col" className="px-4 py-3 text-right font-medium">
              Reported usage
            </th>
            {node.kind === 'research-unit' && (
              <th scope="col" className="px-4 py-3 font-medium">
                CID
              </th>
            )}
          </tr>
        </thead>
        <tbody>
          {workspace.sites.map((site) => (
            <tr key={site.id} className="border-b last:border-b-0">
              <th scope="row" className="px-4 py-3 font-medium">
                {site.name}
              </th>
              <td className="px-4 py-3 text-right tabular-nums">
                {node.sites[site.id]!.share}%
              </td>
              <td className="px-4 py-3 text-right tabular-nums">
                {formatAmount(allocationFor(workspace, node.id, site.id))}{' '}
                {site.resource}
              </td>
              <td className="px-4 py-3 text-right tabular-nums">
                {formatAmount(reportedUsage(workspace, node.id, site.id))}{' '}
                {site.resource}
              </td>
              {node.kind === 'research-unit' && (
                <td className="px-4 py-3 font-mono">
                  {node.sites[site.id]!.cid ?? '—'}
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function NavLinks() {
  const pathname = useLocation().pathname
  return (
    <SidebarGroup>
      <SidebarGroupLabel>Navigation</SidebarGroupLabel>
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuButton
            render={<Link to="/" />}
            isActive={pathname === '/'}
          >
            <LayoutDashboardIcon />
            <span>Contingents</span>
          </SidebarMenuButton>
        </SidebarMenuItem>
        <SidebarMenuItem>
          <SidebarMenuButton
            render={<Link to="/api-demo" />}
            isActive={pathname === '/api-demo'}
          >
            <FlaskConicalIcon />
            <span>API demo</span>
          </SidebarMenuButton>
        </SidebarMenuItem>
        <SidebarMenuItem>
          <SidebarMenuButton
            render={<Link to="/login" />}
            isActive={pathname === '/login'}
          >
            <LogInIcon />
            <span>Login</span>
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarGroup>
  )
}

export function ContingentWorkspace() {
  const { data, isPending, isError, error } = useWorkspace()
  const [selectedId, setSelectedId] = useState('root')

  if (isPending) {
    return (
      <div
        role="status"
        aria-label="Loading contingents"
        className="flex min-h-svh flex-col gap-4 p-4"
      >
        <Skeleton className="h-12" />
        <Skeleton className="min-h-64 flex-1" />
      </div>
    )
  }
  if (isError) {
    return (
      <div className="flex min-h-svh items-center justify-center p-4">
        <Alert variant="destructive" className="max-w-md">
          <AlertTitle>Could not load contingents</AlertTitle>
          <AlertDescription>
            {normalizeApiError(error).message}
          </AlertDescription>
        </Alert>
      </div>
    )
  }

  const node =
    data.nodes.find((item) => item.id === selectedId) ?? data.nodes[0]!

  return (
    <SidebarProvider
      className="min-h-svh"
      style={{ '--sidebar-width': '18rem' } as CSSProperties}
    >
      <Sidebar collapsible="offcanvas" aria-label="Moira navigation">
        <SidebarHeader>
          <Link
            to="/"
            className="focus-visible:ring-sidebar-ring flex flex-col rounded-md px-2 py-1 outline-hidden focus-visible:ring-2"
          >
            <span className="text-base font-semibold tracking-tight">
              Μοίρα
            </span>
            <span className="text-muted-foreground text-xs font-normal">
              / Moira
            </span>
          </Link>
        </SidebarHeader>
        <SidebarContent>
          <NavLinks />
          <SidebarSeparator />
          <SidebarGroup>
            <SidebarGroupLabel>Contingents</SidebarGroupLabel>
            <Hierarchy
              workspace={data}
              selectedId={node.id}
              onSelect={setSelectedId}
            />
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter>
          <span className="text-muted-foreground px-2 text-xs">
            Mock data · v0.1.0
          </span>
        </SidebarFooter>
      </Sidebar>
      <div className="min-w-0 flex-1">
        <section
          aria-label={`${node.name} allocations`}
          className="min-w-0 p-4 sm:p-6"
        >
          <SidebarTrigger className="mb-4" />
          <AllocationTable workspace={data} node={node} />
        </section>
      </div>
    </SidebarProvider>
  )
}
