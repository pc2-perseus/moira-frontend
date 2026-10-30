import { Link } from 'react-router'
import { buttonVariants } from '@/components/ui/button'

export default function NotFound() {
  return (
    <main className="space-y-4">
      <h1 className="text-3xl font-semibold">Page not found</h1>
      <p className="text-muted-foreground">There is nothing at this address.</p>
      <Link className={buttonVariants()} to="/">
        Go home
      </Link>
    </main>
  )
}
