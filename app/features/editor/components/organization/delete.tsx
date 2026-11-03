import { useNavigate } from 'react-router'
import type { OrgUnitRead } from '@/lib/api'
import Dialog from '@/features/editor/components/delete'
import useDeleteOrgUnit from '@/hooks/mutation/useDeleteOrgUnit'
import useDeleteStore from '@/features/editor/hooks/organization/useDeleteStore'

export default function Delete({ unit }: { unit: OrgUnitRead }) {
  const mutation = useDeleteOrgUnit()
  const close = useDeleteStore((state) => state.reset)
  const navigate = useNavigate()

  return (
    <Dialog
      name={unit.name}
      description="This permanently deletes this unit, all its descendant org and research units, and their provider links. Providers are retained. This action cannot be undone."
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
                : '/org/' + unit.parent_id,
              { replace: true },
            )
          },
        })
      }
    />
  )
}
