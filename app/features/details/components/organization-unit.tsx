import { Building2 } from 'lucide-react'
import type { OrgUnitRead as OrganizationUnitRead } from '@/lib/api'
import useSite from '@/hooks/query/useSite'
import useOrganizationUnits from '@/hooks/query/useOrganizationUnits'
import { getAncestors } from '@/lib/ancestors'
import Layout from '@/features/details/components/layout'
import Header from '@/features/details/components/header'
import Card from '@/features/details/components/card/organization-unit'
import Breadcrumbs from '@/features/details/components/breadcrumbs'
import Error from '@/features/details/components/error'
import Loading from '@/features/details/components/loading'
import Actions from '@/features/editor/components/organization-unit/actions'
import Contingents from '@/features/contingents/components/organization-unit'
import Subunits from '@/features/details/components/subunits'
import ProviderTabs from '@/features/providers/components'

export default function OrganizationUnit({
  unit,
}: {
  unit: OrganizationUnitRead
}) {
  const site = useSite(unit.nbs_id)
  const organizationUnits = useOrganizationUnits(unit.nbs_id)
  if (site.error || organizationUnits.error) {
    return (
      <Error
        error={site.error ?? organizationUnits.error}
        onRetry={() => {
          void site.refetch()
          void organizationUnits.refetch()
        }}
      />
    )
  }
  if (site.isPending || organizationUnits.isPending) {
    return <Loading />
  }
  const ancestors = getAncestors(unit.parent_id, organizationUnits.data)

  return (
    <Layout>
      <Breadcrumbs site={site.data} ancestors={ancestors} name={unit.name} />
      <Header name={unit.name} shortCode={unit.short_code} icon={Building2}>
        <Actions unit={unit} />
      </Header>
      <ProviderTabs key={unit.id} siteId={unit.nbs_id}>
        {(provider) => (
          <>
            <Card unit={unit} />
            {provider && (
              <Contingents
                unit={unit}
                ancestors={ancestors}
                provider={provider}
              />
            )}
          </>
        )}
      </ProviderTabs>
      <Subunits siteId={unit.nbs_id} parentId={unit.id} />
    </Layout>
  )
}
