import { Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Spinner } from '@/components/ui/spinner'
import { Alert } from '@/components/ui/alert'
import Dialog from '@/components/ui/dialog'
import { errorMessage } from '@/lib/error'

export default function Delete({
  name,
  description,
  pending,
  error,
  onDelete,
  onClose,
}: {
  name: string
  description: string
  pending: boolean
  error: unknown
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
      {!!error && <Alert variant="destructive">{errorMessage(error)}</Alert>}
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
