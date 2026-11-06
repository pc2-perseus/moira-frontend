import { useStore } from 'zustand'
import { store, type State } from '@/features/editor/store/site/authorization'

export default function useAuthorizationStore<T>(
  selector: (state: State) => T,
) {
  return useStore(store, selector)
}
