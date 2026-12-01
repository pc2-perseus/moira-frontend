import axios from 'axios'
import { Link } from 'react-router'
import { CircleAlert, FileQuestion, ShieldX } from 'lucide-react'
import Status from '@/components/status'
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
  let icon = CircleAlert
  let title = 'Unable to load unit'
  let description = "We couldn't load this unit. Please try again."
  if (invalid || status === 404) {
    icon = FileQuestion
    title = 'Unit not found'
    description =
      'This unit could not be found. Choose another unit from the sidebar or return home.'
  } else if (status === 403) {
    icon = ShieldX
    title = 'Access denied'
    description =
      'You do not have access to this unit. Choose another unit from the sidebar or return home.'
  }

  return (
    <Status icon={icon} title={title} description={description}>
      {!invalid && status !== 404 && status !== 403 && onRetry && (
        <Button onClick={onRetry}>Retry</Button>
      )}
      <Link className={buttonVariants({ variant: 'outline' })} to="/">
        Go home
      </Link>
    </Status>
  )
}
