import { useNavigate } from 'react-router'
import type { OrgUnitRead as OrganizationUnitRead } from '@/lib/api'
import Dialog from '@/features/editor/components/delete'
import useDeleteOrganizationUnit from '@/hooks/mutation/useDeleteOrganizationUnit'
import useDeleteStore from '@/features/editor/hooks/organization-unit/useDeleteStore'

export default function Delete({ unit }: { unit: OrganizationUnitRead }) {
  const mutation = useDeleteOrganizationUnit()
  const close = useDeleteStore((state) => state.reset)
  const navigate = useNavigate()

  return (
    <Dialog
      name={unit.name}
      description="This permanently deletes this unit, all its descendant organization units and research units, and their provider links. Providers are retained. This action cannot be undone."
      pending={mutation.isPending}
      error={mutation.error}
      onClose={close}
      onDelete={() =>
        mutation.mutate(unit, {
          onSuccess: () => {
            close()
            navigate(
              unit.parent_id === null
                ? '/site/' + unit.nbs_id
                : '/organization-unit/' + unit.parent_id,
              { replace: true },
            )
          },
        })
      }
    />
  )
}
