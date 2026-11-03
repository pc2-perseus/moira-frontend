import { Network } from 'lucide-react'

export default function Empty({
  title = 'Your workspace',
  description = 'Choose a contingent from the sidebar to view its organization and research units.',
}: {
  title?: string
  description?: string
}) {
  return (
    <div className="flex min-h-svh flex-1 items-center justify-center px-6 py-16">
      <div className="max-w-sm text-center">
        <div className="bg-secondary text-primary mx-auto mb-5 flex size-14 items-center justify-center rounded-2xl">
          <Network className="size-6" />
        </div>
        <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
        <p className="text-muted-foreground mt-3 text-sm leading-6">
          {description}
        </p>
      </div>
    </div>
  )
}
