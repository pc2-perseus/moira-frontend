import type { OrgUnitRead as OrganizationUnitRead } from '@/lib/api'
import Actions from '@/features/editor/components/actions'
import useUpdateStore from '@/features/editor/hooks/organization-unit/useUpdateStore'
import useDeleteStore from '@/features/editor/hooks/organization-unit/useDeleteStore'

export default function OrganizationUnit({
  unit,
}: {
  unit: OrganizationUnitRead
}) {
  const edit = useUpdateStore((state) => state.setEditor)
  const remove = useDeleteStore((state) => state.setEditor)

  return <Actions onEdit={() => edit(unit)} onDelete={() => remove(unit)} />
}
