import { useState, type ReactNode } from 'react'
import { useIsMutating } from '@tanstack/react-query'
import { Pencil } from 'lucide-react'
import type {
  ContingentRead,
  OrgUnitRead as OrganizationUnitRead,
} from '@/lib/api'
import { Button } from '@/components/ui/button'
import Editor from '@/features/contingents/components/editor'
import Timeline from '@/features/contingents/components/timeline'
import Action from '@/features/contingents/components/timeline/action'
import { getAllocations } from '@/features/contingents/lib/allocations'
import type {
  AllocationField,
  Data,
  Target,
} from '@/features/contingents/types/contingents'

export default function Phases({
  siteId,
  target,
  data,
  allocations,
  ancestors,
  now,
  actions,
}: {
  siteId: number
  target: Target
  data: Data
  allocations: ContingentRead[]
  ancestors: OrganizationUnitRead[]
  now: number
  actions?: ReactNode
}) {
  const { phases, fields } = getAllocations(data, allocations, ancestors, now)
  const [draft, setDraft] = useState<AllocationField[] | null>(null)
  const pending =
    useIsMutating({ mutationKey: ['contingents', siteId, 'save'] }) > 0
  const canChange = fields.some((field) => field.start_date !== null)
  const showActions = !!actions || (!draft && canChange)

  return (
    <Timeline phases={phases} now={now} showWeight>
      {(showActions || draft !== null) && (
        <>
          {showActions && (
            <Action>
              {!draft && canChange && (
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={pending}
                  onClick={() => setDraft(fields)}
                >
                  <Pencil /> Change contingents
                </Button>
              )}
              {actions}
            </Action>
          )}
          {draft && (
            <Editor
              siteId={siteId}
              target={target}
              fields={draft}
              onClose={() => setDraft(null)}
            />
          )}
        </>
      )}
    </Timeline>
  )
}
