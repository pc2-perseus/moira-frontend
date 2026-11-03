import { Spinner } from '@/components/ui/spinner'

export default function Loading() {
  return (
    <div className="text-muted-foreground flex items-center gap-2 p-6 pt-20 text-sm md:p-10">
      <Spinner /> Loading unit
    </div>
  )
}
