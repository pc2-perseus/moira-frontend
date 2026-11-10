import { useStore } from 'zustand'
import {
  store,
  type State,
} from '@/features/editor/store/organization-unit/authorization'

export default function useAuthorizationStore<T>(
  selector: (state: State) => T,
) {
  return useStore(store, selector)
}
