import useReveal from '@/features/tree/hooks/useReveal'
import { Landmark } from 'lucide-react'
import Item from '@/features/tree/components/item'
import OrganizationUnit from '@/features/tree/components/organization-unit'
import ResearchUnit from '@/features/tree/components/research-unit'
import { Button } from '@/components/ui/button'
import { Spinner } from '@/components/ui/spinner'
import type { NbsRead } from '@/lib/api'
import useOrganizationUnits from '@/hooks/query/useOrganizationUnits'
import useResearchUnits from '@/hooks/query/useResearchUnits'
import useSelection from '@/features/tree/hooks/useSelection'
import useCollapse from '@/features/tree/hooks/useCollapse'
import CreateMenu from '@/features/editor/components/create-menu'

export default function Site({ site }: { site: NbsRead }) {
  const organizationUnitQuery = useOrganizationUnits(site.id)
  const researchUnitQuery = useResearchUnits(site.id)
  useReveal(site.id, organizationUnitQuery.data, researchUnitQuery.data)
  const route = useSelection()
  const [isCollapsed, toggleCollapsed] = useCollapse('site:' + site.id)
  const organizationUnitIds = new Set(
    organizationUnitQuery.data?.map((unit) => unit.id),
  )
  function isRoot(parentId: number | null) {
    return (
      parentId === null ||
      (organizationUnitQuery.data !== undefined &&
        !organizationUnitIds.has(parentId))
    )
  }
  const organizationUnits =
    organizationUnitQuery.data?.filter((unit) => isRoot(unit.parent_id)) ?? []
  const researchUnits =
    researchUnitQuery.data?.filter((unit) => isRoot(unit.parent_id)) ?? []
  const pending = organizationUnitQuery.isPending || researchUnitQuery.isPending
  const failed = organizationUnitQuery.isError || researchUnitQuery.isError
  const hasChildren =
    pending ||
    failed ||
    organizationUnits.length > 0 ||
    researchUnits.length > 0

  return (
    <Item
      name={site.name}
      to={'/site/' + site.id}
      icon={Landmark}
      iconClassName="text-blue-600"
      isOpen={!isCollapsed}
      onToggleOpen={hasChildren ? toggleCollapsed : undefined}
      isSelected={route?.type === 'site' && route.id === site.id}
      actions={<CreateMenu name={site.name} siteId={site.id} />}
    >
      {pending && (
        <li className="text-muted-foreground flex items-center gap-2 p-2 text-xs">
          <Spinner /> Loading units
        </li>
      )}
      {failed && (
        <li className="space-y-2 p-2 text-xs">
          <p>Unable to load units.</p>
          <Button
            size="xs"
            variant="outline"
            onClick={() => {
              void organizationUnitQuery.refetch()
              void researchUnitQuery.refetch()
            }}
          >
            Retry
          </Button>
        </li>
      )}
      {organizationUnits.map((unit) => (
        <OrganizationUnit key={unit.id} site={site} unit={unit} />
      ))}
      {researchUnits.map((unit) => (
        <ResearchUnit key={unit.id} unit={unit} />
      ))}
    </Item>
  )
}
