import { useEffect } from 'react'
import useHierarchy from '@/features/workspace/hooks/useHierarchy'
import useSelectStore from '@/features/workspace/hooks/useSelectStore'
import useSelection from '@/features/workspace/hooks/useSelection'

export default function useWorkspace() {
  const query = useHierarchy()
  const selection = useSelectStore((state) => state.selection)
  const resetSelection = useSelectStore((state) => state.reset)
  const units = query.data ?? []
  const selected = useSelection(units, selection)

  useEffect(() => {
    if (query.isSuccess && selection && !selected.selected) {
      resetSelection()
    }
  }, [query.isSuccess, selection, selected.selected, resetSelection])

  return {
    units,
    ...selected,
    isPending: query.isPending,
    error: query.error,
    refetch: query.refetch,
  }
}
