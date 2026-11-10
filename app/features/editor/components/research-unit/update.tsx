import type { ResearchUnitRead } from '@/lib/api'
import Form from '@/features/editor/components/form'
import { unitUpdateSchema } from '@/features/editor/schema/unit'
import useUpdateResearchUnit from '@/hooks/mutation/useUpdateResearchUnit'
import useUpdateStore from '@/features/editor/hooks/research-unit/useUpdateStore'

export default function Update({ unit }: { unit: ResearchUnitRead }) {
  const mutation = useUpdateResearchUnit()
  const close = useUpdateStore((state) => state.reset)

  return (
    <Form
      title="Edit research unit"
      schema={unitUpdateSchema}
      values={{ name: unit.name }}
      pending={mutation.isPending}
      shortCodeLocked
      onClose={close}
      onSubmit={({ name }) =>
        mutation.mutate(
          { unit, body: { name, parent_id: unit.parent_id } },
          { onSuccess: close },
        )
      }
    />
  )
}
