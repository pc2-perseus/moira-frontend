import { useNavigate } from 'react-router'
import Form from '@/features/editor/components/form'
import type { Editor } from '@/features/editor/store/organization/create'
import useCreateOrgUnit from '@/hooks/mutation/useCreateOrgUnit'
import useCreateStore from '@/features/editor/hooks/organization/useCreateStore'

export default function Create({ action }: { action: Editor }) {
  const mutation = useCreateOrgUnit()
  const close = useCreateStore((state) => state.reset)
  const navigate = useNavigate()

  return (
    <Form
      title="Create org unit"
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
              navigate('/org/' + unit.id)
            },
          },
        )
      }
    />
  )
}
