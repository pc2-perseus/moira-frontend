import type { OrgUnitRead as OrganizationUnitRead } from '@/lib/api'
import Form from '@/features/editor/components/form'
import useUpdateOrganizationUnit from '@/hooks/mutation/useUpdateOrganizationUnit'
import useUpdateStore from '@/features/editor/hooks/organization-unit/useUpdateStore'

export default function Update({ unit }: { unit: OrganizationUnitRead }) {
  const mutation = useUpdateOrganizationUnit()
  const close = useUpdateStore((state) => state.reset)

  return (
    <Form
      title="Edit organization unit"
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
