import Breadcrumb from '@/features/details/components/breadcrumb'
import type { NbsRead, OrgUnitRead as OrganizationUnitRead } from '@/lib/api'

export default function Breadcrumbs({
  site,
  ancestors,
  name,
}: {
  site: NbsRead
  ancestors: OrganizationUnitRead[]
  name: string
}) {
  return (
    <nav>
      <ol className="text-muted-foreground flex flex-wrap items-center gap-2 text-xs">
        <Breadcrumb name={site.name} to={'/site/' + site.id} />
        {ancestors.map((ancestor) => (
          <Breadcrumb
            key={ancestor.id}
            name={ancestor.name}
            to={'/organization-unit/' + ancestor.id}
          />
        ))}
        <li>{name}</li>
      </ol>
    </nav>
  )
}
