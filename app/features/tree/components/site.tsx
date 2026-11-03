import useReveal from '@/features/tree/hooks/useReveal'
import { Landmark } from 'lucide-react'
import Item from '@/features/tree/components/item'
import Organization from '@/features/tree/components/organization'
import Research from '@/features/tree/components/research'
import { Button } from '@/components/ui/button'
import { Spinner } from '@/components/ui/spinner'
import type { NbsRead } from '@/lib/api'
import useOrgUnits from '@/hooks/query/useOrgUnits'
import useResearchUnits from '@/hooks/query/useResearchUnits'
import useSelection from '@/features/tree/hooks/useSelection'
import useCollapse from '@/features/tree/hooks/useCollapse'
import CreateMenu from '@/features/editor/components/create-menu'

export default function Site({ site }: { site: NbsRead }) {
  const orgQuery = useOrgUnits(site.id)
  const researchQuery = useResearchUnits(site.id)
  useReveal(site.id, orgQuery.data, researchQuery.data)
  const route = useSelection()
  const [isCollapsed, toggleCollapsed] = useCollapse('site:' + site.id)
  const orgUnits =
    orgQuery.data?.filter((unit) => unit.parent_id === null) ?? []
  const researchUnits =
    researchQuery.data?.filter((unit) => unit.parent_id === null) ?? []
  const pending = orgQuery.isPending || researchQuery.isPending
  const failed = orgQuery.isError || researchQuery.isError
  const hasChildren =
    pending || failed || orgUnits.length > 0 || researchUnits.length > 0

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
              void orgQuery.refetch()
              void researchQuery.refetch()
            }}
          >
            Retry
          </Button>
        </li>
      )}
      {orgUnits.map((unit) => (
        <Organization key={unit.id} site={site} unit={unit} />
      ))}
      {researchUnits.map((unit) => (
        <Research key={unit.id} unit={unit} />
      ))}
    </Item>
  )
}
