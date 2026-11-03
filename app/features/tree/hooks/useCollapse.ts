import { useShallow } from 'zustand/react/shallow'
import useCollapseStore from '@/features/tree/hooks/useCollapseStore.ts'

export default function useCollapse(id: string): [boolean, () => void] {
  const { value, set } = useCollapseStore(
    useShallow((state) => ({
      value: state.collapsed.has(id),
      set: state.toggle,
    })),
  )

  return [value, () => set(id)]
}
