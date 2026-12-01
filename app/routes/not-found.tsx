import { Link } from 'react-router'
import { FileQuestion } from 'lucide-react'
import Status from '@/components/status'
import { buttonVariants } from '@/components/ui/button'

export default function NotFound() {
  return (
    <Status
      icon={FileQuestion}
      title="Page not found"
      description="This page doesn't exist or has moved. Check the address or return home."
    >
      <Link className={buttonVariants()} to="/">
        Go home
      </Link>
    </Status>
  )
}
