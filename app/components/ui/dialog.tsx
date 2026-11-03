import type { ReactNode } from 'react'
import { Dialog as Primitive } from '@base-ui/react/dialog'

type Props = {
  title: string
  description?: string
  pending: boolean

  isOpen: boolean
  onClose: () => void

  children: ReactNode
}

export default function Dialog({
  title,
  description,
  pending,

  isOpen,
  onClose,

  children,
}: Props) {
  return (
    <Primitive.Root
      open={isOpen}
      onOpenChange={(open) => {
        if (!open && !pending) {
          onClose()
        }
      }}
    >
      <Primitive.Portal>
        <Primitive.Backdrop className="fixed inset-0 z-50 bg-black/20 backdrop-blur-xs" />
        <Primitive.Popup className="bg-popover text-popover-foreground fixed top-1/2 left-1/2 z-50 max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 space-y-5 overflow-y-auto rounded-xl border p-6 shadow-lg outline-none">
          <div className="space-y-2">
            <Primitive.Title className="text-lg font-semibold">
              {title}
            </Primitive.Title>
            {description && (
              <Primitive.Description className="text-muted-foreground text-sm">
                {description}
              </Primitive.Description>
            )}
          </div>
          {children}
        </Primitive.Popup>
      </Primitive.Portal>
    </Primitive.Root>
  )
}
