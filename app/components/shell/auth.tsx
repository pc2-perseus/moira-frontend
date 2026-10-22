import { useEffect } from 'react'
import { Navigate, Outlet, useLocation, useNavigate } from 'react-router'
import Error from '@/components/shell/error'
import Loading from '@/components/shell/loading'
import { RETURN_PATH_KEY, safeReturnPath } from '@/features/login/lib/redirect'
import useCurrentUser from '@/hooks/useCurrentUser'

export default function Auth() {
  const { data: user, isPending, error, refetch } = useCurrentUser()
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    if (!user || location.pathname !== '/') {
      return
    }

    try {
      const returnPath = safeReturnPath(sessionStorage.getItem(RETURN_PATH_KEY))
      sessionStorage.removeItem(RETURN_PATH_KEY)
      if (returnPath && returnPath !== '/') {
        navigate(returnPath, { replace: true })
      }
    } catch {
      // Use the home page when session storage is unavailable.
    }
  }, [user, location.pathname, navigate])

  if (isPending) {
    return <Loading />
  }

  if (error) {
    return <Error onRetry={() => void refetch()} />
  }

  if (!user && location.pathname !== '/login') {
    return (
      <Navigate
        to="/login"
        replace
        state={{
          from: `${location.pathname}${location.search}${location.hash}`,
        }}
      />
    )
  }

  if (user && location.pathname === '/login') {
    return <Navigate to="/" replace />
  }

  return <Outlet />
}
