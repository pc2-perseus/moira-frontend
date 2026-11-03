import { useStore } from 'zustand'
import { store, type State } from '@/features/editor/store/research/create'

export default function useCreateStore<T>(selector: (state: State) => T) {
  return useStore(store, selector)
}
