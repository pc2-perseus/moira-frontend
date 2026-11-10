import { Landmark } from 'lucide-react'
import type { NbsRead } from '@/lib/api'
import Layout from '@/features/details/components/layout'
import Header from '@/features/details/components/header'
import Card from '@/features/details/components/card/site'
import Contingents from '@/features/contingents/components/site'
import Subunits from '@/features/details/components/subunits'
import Providers from '@/features/details/components/providers'
import ProviderTabs from '@/features/providers/components'

export default function Site({ site }: { site: NbsRead }) {
  return (
    <Layout>
      <Header name={site.name} shortCode={site.short_code} icon={Landmark} />
      <ProviderTabs key={site.id} siteId={site.id}>
        {(provider) => (
          <>
            <Card site={site} />
            {provider && <Contingents site={site} provider={provider} />}
          </>
        )}
      </ProviderTabs>
      <Subunits siteId={site.id} parentId={null} />
      <Providers siteId={site.id} />
    </Layout>
  )
}
