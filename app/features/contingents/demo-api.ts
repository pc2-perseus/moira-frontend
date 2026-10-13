// Frontend-only demo data. Replace these shapes with OpenAPI-generated models
// and map the feature API when the Moira backend contract is available.
export type OperatorSite = {
  id: string
  name: string
  cidId: number
  resource: string
}
export type SiteAllocation = { share: number; usage: number; cid?: string }
export type ContingentNode = {
  id: string
  parentId: string | null
  name: string
  kind: 'organization' | 'research-unit'
  sites: Record<string, SiteAllocation>
}
export type Workspace = {
  nbs: { name: string; cidId: number; phase: string }
  sites: OperatorSite[]
  totals: Record<string, number>
  nodes: ContingentNode[]
}

const demo: Workspace = {
  nbs: { name: 'Example University', cidId: 42, phase: '2026/27 · Demo phase' },
  sites: [
    {
      id: 'paderborn',
      name: 'Paderborn',
      cidId: 1,
      resource: 'CPU core-hours',
    },
    { id: 'cologne', name: 'Cologne', cidId: 2, resource: 'CPU core-hours' },
  ],
  totals: { paderborn: 1_200_000, cologne: 600_000 },
  nodes: [
    {
      id: 'root',
      parentId: null,
      name: 'Example University',
      kind: 'organization',
      sites: {
        paderborn: { share: 100, usage: 435_000 },
        cologne: { share: 100, usage: 148_000 },
      },
    },
    {
      id: 'natural-sciences',
      parentId: 'root',
      name: 'Natural Sciences',
      kind: 'organization',
      sites: {
        paderborn: { share: 60, usage: 0 },
        cologne: { share: 50, usage: 0 },
      },
    },
    {
      id: 'physics',
      parentId: 'natural-sciences',
      name: 'Institute of Physics',
      kind: 'organization',
      sites: {
        paderborn: { share: 70, usage: 0 },
        cologne: { share: 60, usage: 0 },
      },
    },
    {
      id: 'materials',
      parentId: 'physics',
      name: 'Materials Simulation',
      kind: 'research-unit',
      sites: {
        paderborn: { share: 65, usage: 138_000, cid: '1-42-101' },
        cologne: { share: 50, usage: 37_000, cid: '2-42-101' },
      },
    },
    {
      id: 'quantum',
      parentId: 'physics',
      name: 'Quantum Dynamics',
      kind: 'research-unit',
      sites: {
        paderborn: { share: 35, usage: 72_000, cid: '1-42-102' },
        cologne: { share: 50, usage: 35_000, cid: '2-42-102' },
      },
    },
    {
      id: 'chemistry',
      parentId: 'natural-sciences',
      name: 'Computational Chemistry',
      kind: 'research-unit',
      sites: {
        paderborn: { share: 30, usage: 80_000, cid: '1-42-103' },
        cologne: { share: 40, usage: 28_000, cid: '2-42-103' },
      },
    },
    {
      id: 'engineering',
      parentId: 'root',
      name: 'Engineering',
      kind: 'organization',
      sites: {
        paderborn: { share: 40, usage: 0 },
        cologne: { share: 50, usage: 0 },
      },
    },
    {
      id: 'fluid',
      parentId: 'engineering',
      name: 'Fluid Mechanics',
      kind: 'research-unit',
      sites: {
        paderborn: { share: 75, usage: 145_000, cid: '1-42-201' },
        cologne: { share: 80, usage: 48_000, cid: '2-42-201' },
      },
    },
  ],
}

export async function getDemoWorkspace(): Promise<Workspace> {
  await new Promise((resolve) => setTimeout(resolve, 120))
  return structuredClone(demo)
}

export function allocationFor(
  workspace: Workspace,
  nodeId: string,
  siteId: string,
): number {
  const node = workspace.nodes.find((item) => item.id === nodeId)
  if (!node) throw new Error('Group not found.')
  const parent = node.parentId
    ? workspace.nodes.find((item) => item.id === node.parentId)
    : null
  return parent
    ? (allocationFor(workspace, parent.id, siteId) *
        node.sites[siteId]!.share) /
        100
    : workspace.totals[siteId]!
}

export function reportedUsage(
  workspace: Workspace,
  nodeId: string,
  siteId: string,
): number {
  const node = workspace.nodes.find((item) => item.id === nodeId)
  if (!node) throw new Error('Group not found.')
  const children = workspace.nodes.filter((item) => item.parentId === node.id)
  return children.length
    ? children.reduce(
        (sum, item) => sum + reportedUsage(workspace, item.id, siteId),
        0,
      )
    : node.sites[siteId]!.usage
}
