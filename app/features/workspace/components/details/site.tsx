import Layout from '@/features/workspace/components/details/layout'
import Subunits from '@/features/workspace/components/details/subunits'
import Providers from '@/features/workspace/components/details/providers'
import Usage from '@/features/workspace/components/details/usage'

export default function Site() {
  return (
    <Layout>
      <Usage />
      <Subunits />
      <Providers />
    </Layout>
  )
}
