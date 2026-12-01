import { Pencil, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function Actions({
  onEdit,
  onDelete,
}: {
  onEdit: () => void
  onDelete: () => void
}) {
  return (
    <div className="ml-auto flex shrink-0 gap-2">
      <Button variant="outline" onClick={onEdit}>
        <Pencil /> Edit
      </Button>
      <Button variant="destructive" onClick={onDelete} disabled>
        <Trash2 /> Delete
      </Button>
    </div>
  )
}
