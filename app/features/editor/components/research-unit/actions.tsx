import type { ResearchUnitRead } from '@/lib/api'
import Actions from '@/features/editor/components/actions'
import useUpdateStore from '@/features/editor/hooks/research-unit/useUpdateStore'
import useDeleteStore from '@/features/editor/hooks/research-unit/useDeleteStore'

export default function ResearchUnit({ unit }: { unit: ResearchUnitRead }) {
  const edit = useUpdateStore((state) => state.setEditor)
  const remove = useDeleteStore((state) => state.setEditor)

  return <Actions onEdit={() => edit(unit)} onDelete={() => remove(unit)} />
}
