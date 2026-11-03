import { useNavigate } from 'react-router'
import type { ResearchUnitRead } from '@/lib/api'
import Dialog from '@/features/editor/components/delete'
import useDeleteResearchUnit from '@/hooks/mutation/useDeleteResearchUnit'
import useDeleteStore from '@/features/editor/hooks/research-unit/useDeleteStore'

export default function Delete({ unit }: { unit: ResearchUnitRead }) {
  const mutation = useDeleteResearchUnit()
  const close = useDeleteStore((state) => state.reset)
  const navigate = useNavigate()

  return (
    <Dialog
      name={unit.name}
      description="This permanently deletes this research unit and its provider links. Providers are retained. This action cannot be undone."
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
