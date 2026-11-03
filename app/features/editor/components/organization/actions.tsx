import type { OrgUnitRead } from '@/lib/api'
import Actions from '@/features/editor/components/actions'
import useUpdateStore from '@/features/editor/hooks/organization/useUpdateStore'
import useDeleteStore from '@/features/editor/hooks/organization/useDeleteStore'

export default function Organization({ unit }: { unit: OrgUnitRead }) {
  const edit = useUpdateStore((state) => state.setEditor)
  const remove = useDeleteStore((state) => state.setEditor)

  return <Actions onEdit={() => edit(unit)} onDelete={() => remove(unit)} />
}
