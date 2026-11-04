import { useStore } from 'zustand'
import { store, type State } from '@/features/editor/store/site/authorisation'

export default function useAuthorisationStore<T>(
  selector: (state: State) => T,
) {
  return useStore(store, selector)
}
