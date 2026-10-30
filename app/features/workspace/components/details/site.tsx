import Layout from '@/features/workspace/components/details/layout'
import Subunits from '@/features/workspace/components/details/subunits'
import Providers from '@/features/workspace/components/details/providers'
import Contingents from '@/features/workspace/components/contingents'

export default function Site() {
  return (
    <Layout>
      <Contingents />
      <Subunits />
      <Providers />
    </Layout>
  )
}
