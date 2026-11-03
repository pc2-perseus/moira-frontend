import { Building2 } from 'lucide-react'
import type { OrgUnitRead } from '@/lib/api'
import useSite from '@/hooks/query/useSite'
import useOrgUnits from '@/hooks/query/useOrgUnits'
import { getAncestors } from '@/lib/ancestors'
import Layout from '@/features/details/components/layout'
import Header from '@/features/details/components/header'
import Overview from '@/features/details/components/overview'
import Breadcrumbs from '@/features/details/components/breadcrumbs'
import Error from '@/features/details/components/error'
import Loading from '@/features/details/components/loading'
import Actions from '@/features/editor/components/organization/actions'
import Contingents from '@/features/contingents/components/organization'
import Subunits from '@/features/details/components/subunits'

export default function Organization({ unit }: { unit: OrgUnitRead }) {
  const site = useSite(unit.nbs_id)
  const organizations = useOrgUnits(unit.nbs_id)
  if (site.error || organizations.error) {
    return (
      <Error
        error={site.error ?? organizations.error}
        onRetry={() => {
          void site.refetch()
          void organizations.refetch()
        }}
      />
    )
  }
  if (site.isPending || organizations.isPending) {
    return <Loading />
  }
  const ancestors = getAncestors(unit.parent_id, organizations.data)

  return (
    <Layout>
      <Breadcrumbs site={site.data} ancestors={ancestors} name={unit.name} />
      <Header name={unit.name} shortCode={unit.short_code} icon={Building2}>
        <Actions unit={unit} />
      </Header>
      <Overview
        name={unit.name}
        shortCode={unit.short_code}
        type="Organization"
      />
      <Contingents unit={unit} ancestors={ancestors} />
      <Subunits siteId={unit.nbs_id} parentId={unit.id} />
    </Layout>
  )
}
