import type { ResearchUnitRead } from '@/lib/api'
import Form from '@/features/editor/components/form'
import useUpdateResearchUnit from '@/hooks/mutation/useUpdateResearchUnit'
import useUpdateStore from '@/features/editor/hooks/research-unit/useUpdateStore'

export default function Update({ unit }: { unit: ResearchUnitRead }) {
  const mutation = useUpdateResearchUnit()
  const close = useUpdateStore((state) => state.reset)

  return (
    <Form
      title="Edit research unit"
      values={{ name: unit.name, short_code: unit.short_code }}
      pending={mutation.isPending}
      error={mutation.error}
      onClose={close}
      onSubmit={(values) =>
        mutation.mutate(
          { unit, body: { ...values, parent_id: unit.parent_id } },
          { onSuccess: close },
        )
      }
    />
  )
}
