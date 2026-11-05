import { useState } from 'react'
import { Hash, RefreshCw } from 'lucide-react'
import type { BetreiberStandortRead } from '@/lib/api'
import { Button } from '@/components/ui/button'
import Dialog from '@/components/ui/dialog'
import { Spinner } from '@/components/ui/spinner'
import { Alert } from '@/components/ui/alert'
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
  const query = useResearchUnitCid(unitId, provider.id, open)
  const mutation = useUpdateResearchUnitCid()

  return (
    <>
      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={() => {
          mutation.reset()
          setOpen(true)
        }}
      >
        <Hash /> Change CID
      </Button>
      {open && (
        <Dialog
          title="Change CID"
          description={provider.name}
          isOpen
          pending={mutation.isPending}
          onClose={() => setOpen(false)}
        >
          {query.isPending && (
            <p className="text-muted-foreground flex items-center gap-2 text-sm">
              <Spinner /> Loading CID
            </p>
          )}
          {!query.data && query.isError && (
            <Alert variant="destructive" className="space-y-3">
              <p>Unable to load CID.</p>
              <Button
                variant="outline"
                disabled={query.isFetching}
                onClick={() => void query.refetch()}
              >
                {query.isFetching ? <Spinner /> : <RefreshCw />} Retry
              </Button>
            </Alert>
          )}
          {query.data && (
            <Form
              cid={query.data.cid}
              pending={mutation.isPending}
              error={mutation.error}
              onClose={() => setOpen(false)}
              onSubmit={(cid) =>
                mutation.mutate(
                  { unitId, providerId: provider.id, cid },
                  { onSuccess: () => setOpen(false) },
                )
              }
            />
          )}
        </Dialog>
      )}
    </>
  )
}
