import type { OrgUnitRead as OrganizationUnitRead } from '@/lib/api'
import Form from '@/features/editor/components/organization-unit/form'
import useUpdateOrganizationUnit from '@/hooks/mutation/useUpdateOrganizationUnit'
import useUpdateStore from '@/features/editor/hooks/organization-unit/useUpdateStore'

export default function Update({ unit }: { unit: OrganizationUnitRead }) {
  const mutation = useUpdateOrganizationUnit()
  const close = useUpdateStore((state) => state.reset)

  return (
    <Form
      title="Edit organization unit"
      values={{
        name: unit.name,
        short_code: unit.short_code,
        authorization_id: unit.authorized_group_id ?? '',
      }}
      pending={mutation.isPending}
      shortCodeLocked
      onClose={close}
      onSubmit={({ authorization_id, name }) =>
        mutation.mutate(
          {
            unit,
            body: {
              name,
              authorized_group_id: authorization_id || null,
              parent_id: unit.parent_id,
            },
          },
          { onSuccess: close },
        )
      }
    />
  )
}
