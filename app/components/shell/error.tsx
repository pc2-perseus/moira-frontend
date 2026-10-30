import { Link } from 'react-router'
import { Button, buttonVariants } from '@/components/ui/button'

export default function Error({ onRetry }: { onRetry?: () => void }) {
  return (
    <main className="mx-auto max-w-xl space-y-4 px-5 py-20">
      <h1 className="text-2xl font-semibold">Something went wrong</h1>
      <p className="text-muted-foreground">Please try again.</p>
      {onRetry ? (
        <Button onClick={onRetry}>Try again</Button>
      ) : (
        <Link className={buttonVariants()} to="/">
          Go home
        </Link>
      )}
    </main>
  )
}
