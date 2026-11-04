import { useNavigate } from 'react-router'
import Form from '@/features/editor/components/organization-unit/form'
import type { Editor } from '@/features/editor/store/organization-unit/create'
import useCreateOrganizationUnit from '@/hooks/mutation/useCreateOrganizationUnit'
import useCreateStore from '@/features/editor/hooks/organization-unit/useCreateStore'

export default function Create({ action }: { action: Editor }) {
  const mutation = useCreateOrganizationUnit()
  const close = useCreateStore((state) => state.reset)
  const navigate = useNavigate()

  return (
    <Form
      title="Create organization unit"
      values={{ name: '', short_code: '', authorisation_id: '' }}
      pending={mutation.isPending}
      error={mutation.error}
      onClose={close}
      onSubmit={({ authorisation_id, ...values }) =>
        mutation.mutate(
          {
            siteId: action.siteId,
            body: {
              ...values,
              authorised_project_id: authorisation_id || null,
              parent_id: action.parentId,
            },
          },
          {
            onSuccess: (unit) => {
              close()
              navigate('/organization-unit/' + unit.id)
            },
          },
        )
      }
    />
  )
}
