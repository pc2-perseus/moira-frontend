import { Link } from 'react-router'
import { CircleAlert } from 'lucide-react'
import Status from '@/components/status'
import { Button, buttonVariants } from '@/components/ui/button'

export default function Error({ onRetry }: { onRetry?: () => void }) {
  return (
    <main>
      <Status
        icon={CircleAlert}
        title="Something went wrong"
        description="We couldn't load this page. Please try again."
      >
        {onRetry ? (
          <Button onClick={onRetry}>Try again</Button>
        ) : (
          <Link className={buttonVariants()} to="/">
            Go home
          </Link>
        )}
      </Status>
    </main>
  )
}
