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
        authorisation_id: unit.authorised_project_id ?? '',
      }}
      pending={mutation.isPending}
      error={mutation.error}
      onClose={close}
      onSubmit={({ authorisation_id, ...values }) =>
        mutation.mutate(
          {
            unit,
            body: {
              ...values,
              authorised_project_id: authorisation_id || null,
              parent_id: unit.parent_id,
            },
          },
          { onSuccess: close },
        )
      }
    />
  )
}
