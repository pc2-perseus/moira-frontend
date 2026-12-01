import { useStore } from 'zustand'
import { store } from '@/features/tree/store/collapse.ts'
import type { State } from '@/features/tree/store/collapse.ts'

export default function useCollapseStore<T>(selector: (state: State) => T) {
  return useStore(store, selector)
}
