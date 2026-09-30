import { Link } from 'react-router'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { SystemStatusCard } from '@/features/system-status/system-status-card'

export function meta() {
  return [
    { title: 'Moira | Home' },
    {
      name: 'description',
      content: 'A frontend ready for FastAPI integration.',
    },
  ]
}

export default function Home() {
  return (
    <div className="space-y-12">
      <section className="max-w-2xl space-y-5">
        <Badge variant="outline">Frontend foundation</Badge>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          A clear starting point for what comes next.
        </h1>
        <p className="text-muted-foreground text-base leading-relaxed">
          Explore the live system status below. The same interface works with
          local demo data today and a generated FastAPI contract later.
        </p>
        <Button asChild>
          <Link to="/api-demo">Explore API architecture</Link>
        </Button>
      </section>
      <section aria-label="System status">
        <SystemStatusCard />
      </section>
    </div>
  )
}
