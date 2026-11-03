import { Pencil } from 'lucide-react'
import { Button } from '@/components/ui/button.tsx'

export default function Action({
  disabled,
  onClick,
}: {
  disabled: boolean
  onClick: () => void
}) {
  return (
    <li className="relative min-w-0 border-l pb-7 pl-5 last:border-transparent last:pb-0 sm:pl-7">
      <span className="border-background bg-primary ring-primary/30 absolute top-2 -left-1.5 size-3 rounded-full border-2 ring-2" />
      <Button
        type="button"
        variant="outline"
        size="sm"
        disabled={disabled}
        onClick={onClick}
      >
        <Pencil /> Change
      </Button>
    </li>
  )
}
