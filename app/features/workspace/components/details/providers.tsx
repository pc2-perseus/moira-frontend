import { Server } from 'lucide-react'
import useDetails from '@/features/workspace/hooks/useDetails'
import { isSite } from '@/features/workspace/lib/units'

export default function Providers() {
  const site = useDetails().unit
  if (!isSite(site)) {
    return null
  }
  const data = site.betreiberstandorte

  return (
    <section className="space-y-4">
      <h2 className="text-sm font-semibold">Your providers</h2>
      {data.length ? (
        <div className="grid gap-3 sm:grid-cols-2">
          {data.map((provider) => (
            <div
              key={provider.id ?? provider.short_code}
              className="bg-card flex items-center gap-3 rounded-xl border p-4"
            >
              <Server className="text-muted-foreground size-4 shrink-0" />
              <div>
                <p className="text-sm font-medium">{provider.name}</p>
                <p className="text-muted-foreground mt-1 text-xs">
                  {provider.short_code}
                </p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-muted-foreground text-sm">
          No providers are available for your account.
        </p>
      )}
    </section>
  )
}
