import { useParams } from 'react-router'
import useOrganizationUnit from '@/hooks/query/useOrganizationUnit'
import OrganizationUnit from '@/features/details/components/organization-unit'
import Error from '@/features/details/components/error'
import Loading from '@/features/details/components/loading'

export default function Page() {
  const params = useParams()
  const id = Number(params.id)
  const valid = Number.isSafeInteger(id) && id > 0
  const query = useOrganizationUnit(valid ? id : undefined)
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

  return <OrganizationUnit unit={query.data} />
}
