import Site from '@/features/workspace/components/details/site'
import Organization from '@/features/workspace/components/details/organization'
import Research from '@/features/workspace/components/details/research'
import useDetails from '@/features/workspace/hooks/useDetails'
import { isSite, isOrganization } from '@/features/workspace/lib/units'

export default function Details() {
  const { unit } = useDetails()

  if (isSite(unit)) {
    return <Site />
  }
  if (isOrganization(unit)) {
    return <Organization />
  }

  return <Research />
}
