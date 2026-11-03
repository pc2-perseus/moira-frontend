import Breadcrumb from '@/features/details/components/breadcrumb'
import type { NbsRead, OrgUnitRead } from '@/lib/api'

export default function Breadcrumbs({
  site,
  ancestors,
  name,
}: {
  site: NbsRead
  ancestors: OrgUnitRead[]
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
            to={'/org/' + ancestor.id}
          />
        ))}
        <li>{name}</li>
      </ol>
    </nav>
  )
}
