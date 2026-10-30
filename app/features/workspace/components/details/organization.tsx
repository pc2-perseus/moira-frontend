import Layout from '@/features/workspace/components/details/layout'
import Subunits from '@/features/workspace/components/details/subunits'
import Usage from '@/features/workspace/components/details/usage'

export default function Organization() {
  return (
    <Layout>
      <Usage />
      <Subunits />
    </Layout>
  )
}
