import { useState } from 'react'
import { useIsMutating } from '@tanstack/react-query'
import type {
  ContingentRead,
  OrgUnitRead as OrganizationUnitRead,
} from '@/lib/api'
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
}: {
  siteId: number
  target: Target
  data: Data
  allocations: ContingentRead[]
  ancestors: OrganizationUnitRead[]
  now: number
}) {
  const { phases, fields } = getAllocations(data, allocations, ancestors, now)
  const [draft, setDraft] = useState<AllocationField[] | null>(null)
  const pending =
    useIsMutating({ mutationKey: ['contingents', siteId, 'save'] }) > 0

  return (
    <Timeline phases={phases} now={now} showWeight>
      {draft ? (
        <Editor
          siteId={siteId}
          target={target}
          fields={draft}
          onClose={() => setDraft(null)}
        />
      ) : (
        fields.some((field) => field.start_date !== null) && (
          <Action disabled={pending} onClick={() => setDraft(fields)} />
        )
      )}
    </Timeline>
  )
}
