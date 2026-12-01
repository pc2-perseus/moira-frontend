import { Building2 } from 'lucide-react'
import Item from '@/features/tree/components/item'
import ResearchUnit from '@/features/tree/components/research-unit'
import type { NbsRead, OrgUnitRead as OrganizationUnitRead } from '@/lib/api'
import useOrganizationUnits from '@/hooks/query/useOrganizationUnits'
import useResearchUnits from '@/hooks/query/useResearchUnits'
import useSelection from '@/features/tree/hooks/useSelection'
import useCollapse from '@/features/tree/hooks/useCollapse'
import CreateMenu from '@/features/editor/components/create-menu'

export default function OrganizationUnit({
  site,
  unit,
}: {
  site: NbsRead
  unit: OrganizationUnitRead
}) {
  const organizationUnitQuery = useOrganizationUnits(site.id)
  const researchUnitQuery = useResearchUnits(site.id)
  const route = useSelection()
  const [isCollapsed, toggleCollapsed] = useCollapse(
    'organization-unit:' + unit.id,
  )
  const organizationUnits =
    organizationUnitQuery.data?.filter(
      (child) => child.parent_id === unit.id,
    ) ?? []
  const researchUnits =
    researchUnitQuery.data?.filter((child) => child.parent_id === unit.id) ?? []
  const hasChildren = organizationUnits.length > 0 || researchUnits.length > 0

  return (
    <Item
      name={unit.name}
      to={'/organization-unit/' + unit.id}
      icon={Building2}
      iconClassName="text-amber-700"
      isOpen={!isCollapsed}
      onToggleOpen={hasChildren ? toggleCollapsed : undefined}
      isSelected={route?.type === 'organization-unit' && route.id === unit.id}
      actions={
        <CreateMenu name={unit.name} siteId={site.id} parentId={unit.id} />
      }
    >
      {organizationUnits.map((child) => (
        <OrganizationUnit key={child.id} site={site} unit={child} />
      ))}
      {researchUnits.map((child) => (
        <ResearchUnit key={child.id} unit={child} />
      ))}
    </Item>
  )
}
