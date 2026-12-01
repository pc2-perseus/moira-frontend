import { useParams } from 'react-router'
import useResearchUnit from '@/hooks/query/useResearchUnit'
import ResearchUnit from '@/features/details/components/research-unit'
import Error from '@/features/details/components/error'
import Loading from '@/features/details/components/loading'

export default function Page() {
  const params = useParams()
  const id = Number(params.id)
  const valid = Number.isSafeInteger(id) && id > 0
  const query = useResearchUnit(valid ? id : undefined)
  if (!valid || query.error) {
    return (
      <Error
        invalid={!valid}
        error={query.error}
        onRetry={() => void query.refetch()}
      />
    )
  }
  if (query.isPending) {
    return <Loading />
  }

  return <ResearchUnit unit={query.data} />
}
