import { useStore } from 'zustand'
import { store, type State } from '@/features/editor/store/organization/create'

export default function useCreateStore<T>(selector: (state: State) => T) {
  return useStore(store, selector)
}
