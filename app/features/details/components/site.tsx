import { Landmark, Pencil } from 'lucide-react'
import type { NbsRead } from '@/lib/api'
import { Button } from '@/components/ui/button'
import Layout from '@/features/details/components/layout'
import Header from '@/features/details/components/header'
import Overview from '@/features/details/components/overview'
import Contingents from '@/features/contingents/components/site'
import Subunits from '@/features/details/components/subunits'
import Providers from '@/features/details/components/providers'
import Authorisation from '@/features/details/components/authorisation'
import useAuthorisationStore from '@/features/editor/hooks/site/useAuthorisationStore'

export default function Site({ site }: { site: NbsRead }) {
  const edit = useAuthorisationStore((state) => state.setEditor)

  return (
    <Layout>
      <Header name={site.name} shortCode={site.short_code} icon={Landmark} />
      <Overview name={site.name} shortCode={site.short_code} type="Site">
        <Authorisation value={site.authorised_project_id}>
          <Button variant="outline" size="xs" onClick={() => edit(site)}>
            <Pencil />
            {site.authorised_project_id ? 'Change' : 'Set'}
          </Button>
        </Authorisation>
      </Overview>
      <Contingents site={site} />
      <Subunits siteId={site.id} parentId={null} />
      <Providers siteId={site.id} />
    </Layout>
  )
}
