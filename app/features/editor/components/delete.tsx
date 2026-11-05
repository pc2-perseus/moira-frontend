import { Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Spinner } from '@/components/ui/spinner'
import Dialog from '@/components/ui/dialog'

export default function Delete({
  name,
  description,
  pending,
  onDelete,
  onClose,
}: {
  name: string
  description: string
  pending: boolean
  onDelete: () => void
  onClose: () => void
}) {
  return (
    <Dialog
      title={'Delete ' + name + '?'}
      description={description}
      pending={pending}
      isOpen
      onClose={onClose}
    >
      <div className="flex justify-end gap-2">
        <Button variant="outline" disabled={pending} onClick={onClose}>
          Cancel
        </Button>
        <Button variant="destructive" disabled={pending} onClick={onDelete}>
          {pending ? <Spinner /> : <Trash2 />}
          {pending ? 'Deleting' : 'Delete'}
        </Button>
      </div>
    </Dialog>
  )
}
