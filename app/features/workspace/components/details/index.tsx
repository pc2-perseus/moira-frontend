import Site from '@/features/workspace/components/details/site'
import Organization from '@/features/workspace/components/details/organization'
import Research from '@/features/workspace/components/details/research'
import useNbs from '@/features/workspace/hooks/useNbs'
import { isSite, isOrganization } from '@/features/workspace/lib/units'

export default function Details() {
  const { selected } = useNbs()

  if (isSite(selected!)) return <Site />
  if (isOrganization(selected!)) return <Organization />
  return <Research />
}
