import type { ResearchUnitRead } from '@/lib/api'
import Actions from '@/features/editor/components/actions'
import useUpdateStore from '@/features/editor/hooks/research/useUpdateStore'
import useDeleteStore from '@/features/editor/hooks/research/useDeleteStore'

export default function Research({ unit }: { unit: ResearchUnitRead }) {
  const edit = useUpdateStore((state) => state.setEditor)
  const remove = useDeleteStore((state) => state.setEditor)

  return <Actions onEdit={() => edit(unit)} onDelete={() => remove(unit)} />
}
