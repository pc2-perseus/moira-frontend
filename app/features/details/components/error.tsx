import axios from 'axios'
import { Link } from 'react-router'
import { Button, buttonVariants } from '@/components/ui/button'

export default function Error({
  error,
  invalid = false,
  onRetry,
}: {
  error?: unknown
  invalid?: boolean
  onRetry?: () => void
}) {
  const status = axios.isAxiosError(error) ? error.response?.status : undefined
  let message = 'Unable to load this unit.'
  if (invalid || status === 404) {
    message = 'This unit could not be found.'
  } else if (status === 403) {
    message = 'You do not have access to this unit.'
  }

  return (
    <div className="space-y-4 p-6 pt-20 md:p-10">
      <h1 className="text-xl font-semibold">{message}</h1>
      {!invalid && status !== 404 && status !== 403 && onRetry && (
        <Button variant="outline" onClick={onRetry}>
          Retry
        </Button>
      )}
      <Link className={buttonVariants({ variant: 'outline' })} to="/">
        Go home
      </Link>
    </div>
  )
}
