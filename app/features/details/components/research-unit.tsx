import { UsersRound } from 'lucide-react'
import type { ResearchUnitRead } from '@/lib/api'
import useSite from '@/hooks/query/useSite'
import useOrganizationUnits from '@/hooks/query/useOrganizationUnits'
import { getAncestors } from '@/lib/ancestors'
import Layout from '@/features/details/components/layout'
import Header from '@/features/details/components/header'
import Card from '@/features/details/components/card/research-unit'
import Breadcrumbs from '@/features/details/components/breadcrumbs'
import Error from '@/features/details/components/error'
import Loading from '@/features/details/components/loading'
import Actions from '@/features/editor/components/research-unit/actions'
import Contingents from '@/features/contingents/components/research-unit'
import ProviderTabs from '@/features/providers/components'

export default function ResearchUnit({ unit }: { unit: ResearchUnitRead }) {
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
      <Header name={unit.name} shortCode={unit.short_code} icon={UsersRound}>
        <Actions unit={unit} />
      </Header>
      <ProviderTabs key={unit.id} siteId={unit.nbs_id}>
        {(provider) => (
          <>
            <Card unit={unit} provider={provider} />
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
    </Layout>
  )
}
