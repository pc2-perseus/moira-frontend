import { Landmark } from 'lucide-react'
import type { NbsRead } from '@/lib/api'
import Layout from '@/features/details/components/layout'
import Header from '@/features/details/components/header'
import Overview from '@/features/details/components/overview'
import Contingents from '@/features/contingents/components/site'
import Subunits from '@/features/details/components/subunits'
import Providers from '@/features/details/components/providers'

export default function Site({ site }: { site: NbsRead }) {
  return (
    <Layout>
      <Header name={site.name} shortCode={site.short_code} icon={Landmark} />
      <Overview name={site.name} shortCode={site.short_code} type="Site" />
      <Contingents site={site} />
      <Subunits siteId={site.id} parentId={null} />
      <Providers siteId={site.id} />
    </Layout>
  )
}
