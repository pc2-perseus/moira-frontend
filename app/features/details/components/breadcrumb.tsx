import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router'

export default function Breadcrumb({ name, to }: { name: string; to: string }) {
  return (
    <li className="flex items-center gap-2">
      <Link
        to={to}
        className="hover:text-foreground rounded outline-none focus-visible:ring-2"
      >
        {name}
      </Link>
      <ChevronRight className="size-3" />
    </li>
  )
}
