import Site from '@/features/workspace/components/details/site'
import Organization from '@/features/workspace/components/details/organization'
import Research from '@/features/workspace/components/details/research'
import useDetails from '@/features/workspace/hooks/useDetails'
import { isSite, isOrganization, key } from '@/features/workspace/lib/units'

export default function Details() {
  const { unit } = useDetails()

  if (isSite(unit)) {
    return <Site key={key(unit)} />
  }
  if (isOrganization(unit)) {
    return <Organization key={key(unit)} />
  }

  return <Research key={key(unit)} />
}
