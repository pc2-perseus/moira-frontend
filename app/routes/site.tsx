import { useParams } from 'react-router'
import useSite from '@/hooks/query/useSite'
import Site from '@/features/details/components/site'
import Error from '@/features/details/components/error'
import Loading from '@/features/details/components/loading'

export default function Page() {
  const params = useParams()
  const id = Number(params.id)
  const valid = Number.isSafeInteger(id) && id > 0
  const query = useSite(valid ? id : undefined)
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

  return <Site site={query.data} />
}
