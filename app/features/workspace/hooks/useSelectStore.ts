import { useStore } from 'zustand'
import { store } from '@/features/workspace/store/select'
import type { State } from '@/features/workspace/store/select'

export default function useSelectStore<T>(selector: (state: State) => T) {
  return useStore(store, selector)
}
