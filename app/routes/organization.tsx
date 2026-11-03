import { useParams } from 'react-router'
import useOrgUnit from '@/hooks/query/useOrgUnit'
import Organization from '@/features/details/components/organization'
import Error from '@/features/details/components/error'
import Loading from '@/features/details/components/loading'

export default function Page() {
  const params = useParams()
  const id = Number(params.id)
  const valid = Number.isSafeInteger(id) && id > 0
  const query = useOrgUnit(valid ? id : undefined)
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

  return <Organization unit={query.data} />
}
