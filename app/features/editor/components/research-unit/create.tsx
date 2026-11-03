import { useNavigate } from 'react-router'
import Form from '@/features/editor/components/form'
import type { Editor } from '@/features/editor/store/research-unit/create'
import useCreateResearchUnit from '@/hooks/mutation/useCreateResearchUnit'
import useCreateStore from '@/features/editor/hooks/research-unit/useCreateStore'

export default function Create({ action }: { action: Editor }) {
  const mutation = useCreateResearchUnit()
  const close = useCreateStore((state) => state.reset)
  const navigate = useNavigate()

  return (
    <Form
      title="Create research unit"
      values={{ name: '', short_code: '' }}
      pending={mutation.isPending}
      error={mutation.error}
      onClose={close}
      onSubmit={(values) =>
        mutation.mutate(
          {
            siteId: action.siteId,
            body: { ...values, parent_id: action.parentId },
          },
          {
            onSuccess: (unit) => {
              close()
              navigate('/research-unit/' + unit.id)
            },
          },
        )
      }
    />
  )
}
