import axios from 'axios'
import { Navigate, useLocation } from 'react-router'
import Error from '@/components/shell/error'

export default function Boundary({ error }: { error: unknown }) {
  const location = useLocation()
  if (axios.isAxiosError(error) && error.response?.status === 401) {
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

  return <Error />
}
