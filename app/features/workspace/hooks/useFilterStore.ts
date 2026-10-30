import { useStore } from 'zustand'
import { store } from '@/features/workspace/store/filter'
import type { State } from '@/features/workspace/store/filter'

export default function useFilterStore<T>(selector: (state: State) => T) {
  return useStore(store, selector)
}
