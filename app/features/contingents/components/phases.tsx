import { useState, type ReactNode } from 'react'
import { useIsMutating } from '@tanstack/react-query'
import { Pencil, RefreshCw } from 'lucide-react'
import type {
  ContingentRead,
  OrgUnitRead as OrganizationUnitRead,
} from '@/lib/api'
import { Button } from '@/components/ui/button'
import { Alert } from '@/components/ui/alert'
import { Spinner } from '@/components/ui/spinner'
import Editor from '@/features/contingents/components/editor'
import Timeline from '@/features/contingents/components/timeline'
import Action from '@/features/contingents/components/timeline/action'
import { getAllocations } from '@/features/contingents/lib/allocations'
import useSiblingAllocations from '@/features/contingents/hooks/useSiblingAllocations'
import type {
  AllocationField,
  Data,
  Target,
} from '@/features/contingents/types/contingents'

export default function Phases({
  siteId,
  target,
  parentId,
  data,
  allocations,
  ancestors,
  now,
  actions,
}: {
  siteId: number
  target: Target
  parentId: number | null
  data: Data
  allocations: ContingentRead[]
  ancestors: OrganizationUnitRead[]
  now: number
  actions?: ReactNode
}) {
  const showPercentage =
    parentId !== null && ancestors.some((ancestor) => ancestor.id === parentId)
  const siblings = useSiblingAllocations(
    showPercentage ? siteId : undefined,
    parentId,
    data.phases,
  )
  const { phases, fields } = getAllocations(
    data,
    allocations,
    ancestors,
    now,
    siblings.data,
  )
  const [draft, setDraft] = useState<AllocationField[] | null>(null)
  const pending =
    useIsMutating({ mutationKey: ['contingents', siteId, 'save'] }) > 0
  const canChange = fields.some((field) => field.start_date !== null)
  const showActions = !!actions || (!draft && canChange)

  return (
    <div className="space-y-3">
      {showPercentage && siblings.isError && (
        <Alert variant="destructive">
          Unable to load allocation percentages.{' '}
          <Button
            variant="outline"
            disabled={siblings.isFetching}
            onClick={siblings.refetch}
          >
            {siblings.isFetching ? <Spinner /> : <RefreshCw />} Retry
          </Button>
        </Alert>
      )}
      <Timeline
        phases={phases}
        now={now}
        showWeight
        showPercentage={showPercentage}
      >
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
    </div>
  )
}
