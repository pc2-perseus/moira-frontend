import { Building2 } from 'lucide-react'
import Item from '@/features/tree/components/item'
import Research from '@/features/tree/components/research'
import type { NbsRead, OrgUnitRead } from '@/lib/api'
import useOrgUnits from '@/hooks/query/useOrgUnits'
import useResearchUnits from '@/hooks/query/useResearchUnits'
import useSelection from '@/features/tree/hooks/useSelection'
import useCollapse from '@/features/tree/hooks/useCollapse'
import CreateMenu from '@/features/editor/components/create-menu'

export default function Organization({
  site,
  unit,
}: {
  site: NbsRead
  unit: OrgUnitRead
}) {
  const orgQuery = useOrgUnits(site.id)
  const researchQuery = useResearchUnits(site.id)
  const route = useSelection()
  const [isCollapsed, toggleCollapsed] = useCollapse('organization:' + unit.id)
  const orgUnits =
    orgQuery.data?.filter((child) => child.parent_id === unit.id) ?? []
  const researchUnits =
    researchQuery.data?.filter((child) => child.parent_id === unit.id) ?? []
  const hasChildren = orgUnits.length > 0 || researchUnits.length > 0

  return (
    <Item
      name={unit.name}
      to={'/org/' + unit.id}
      icon={Building2}
      iconClassName="text-amber-700"
      isOpen={!isCollapsed}
      onToggleOpen={hasChildren ? toggleCollapsed : undefined}
      isSelected={route?.type === 'organization' && route.id === unit.id}
      actions={
        <CreateMenu name={unit.name} siteId={site.id} parentId={unit.id} />
      }
    >
      {orgUnits.map((child) => (
        <Organization key={child.id} site={site} unit={child} />
      ))}
      {researchUnits.map((child) => (
        <Research key={child.id} unit={child} />
      ))}
    </Item>
  )
}
