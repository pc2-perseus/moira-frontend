import { useStore } from 'zustand'
import { store } from '@/features/workspace/store/collapse'
import type { State } from '@/features/workspace/store/collapse'

export default function useCollapseStore<T>(selector: (state: State) => T) {
  return useStore(store, selector)
}
