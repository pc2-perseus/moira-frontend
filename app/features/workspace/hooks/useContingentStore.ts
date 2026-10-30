import { useStore } from 'zustand'
import { store } from '@/features/workspace/store/contingents'
import type { State } from '@/features/workspace/store/contingents'

export default function useContingentStore<T>(selector: (state: State) => T) {
  return useStore(store, selector)
}
