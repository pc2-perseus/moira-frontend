import { useState } from 'react'
import { Pencil, RefreshCw } from 'lucide-react'
import type { BetreiberStandortRead } from '@/lib/api'
import { Button } from '@/components/ui/button'
import Dialog from '@/components/ui/dialog'
import { Spinner } from '@/components/ui/spinner'
import Form from '@/features/cid/components/form'
import useResearchUnitCid from '@/hooks/query/useResearchUnitCid'
import useUpdateResearchUnitCid from '@/hooks/mutation/useUpdateResearchUnitCid'

export default function Cid({
  unitId,
  provider,
}: {
  unitId: number
  provider: BetreiberStandortRead
}) {
  const [open, setOpen] = useState(false)
  const query = useResearchUnitCid(unitId, provider.id)
  const mutation = useUpdateResearchUnitCid()
  if (query.isPending) {
    return (
      <span className="text-muted-foreground flex items-center gap-2">
        <Spinner /> Loading CID
      </span>
    )
  }
  if (!query.data) {
    return (
      <>
        <span className="text-destructive">Unable to load CID.</span>
        <Button
          variant="outline"
          size="xs"
          disabled={query.isFetching}
          onClick={() => void query.refetch()}
        >
          {query.isFetching ? <Spinner /> : <RefreshCw />} Retry
        </Button>
      </>
    )
  }

  return (
    <>
      {query.data.cid ?? '–'}
      <Button
        type="button"
        variant="outline"
        size="xs"
        onClick={() => {
          mutation.reset()
          setOpen(true)
        }}
      >
        <Pencil /> Set
      </Button>
      {query.isError && (
        <span className="text-destructive flex flex-wrap items-center gap-2 text-xs">
          Unable to refresh CID.
          <Button
            variant="outline"
            size="xs"
            disabled={query.isFetching}
            onClick={() => void query.refetch()}
          >
            {query.isFetching ? <Spinner /> : <RefreshCw />} Retry
          </Button>
        </span>
      )}
      {open && (
        <Dialog
          title="CID"
          description={provider.name}
          isOpen
          pending={mutation.isPending}
          onClose={() => setOpen(false)}
        >
          <Form
            cid={query.data.cid}
            pending={mutation.isPending}
            onClose={() => setOpen(false)}
            onSubmit={(cid) =>
              mutation.mutate(
                { unitId, providerId: provider.id, cid },
                { onSuccess: () => setOpen(false) },
              )
            }
          />
        </Dialog>
      )}
    </>
  )
}
