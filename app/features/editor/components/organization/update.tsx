import type { OrgUnitRead } from '@/lib/api'
import Form from '@/features/editor/components/form'
import useUpdateOrgUnit from '@/hooks/mutation/useUpdateOrgUnit'
import useUpdateStore from '@/features/editor/hooks/organization/useUpdateStore'

export default function Update({ unit }: { unit: OrgUnitRead }) {
  const mutation = useUpdateOrgUnit()
  const close = useUpdateStore((state) => state.reset)

  return (
    <Form
      title="Edit org unit"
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
