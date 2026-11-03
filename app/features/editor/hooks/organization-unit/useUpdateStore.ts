import { useStore } from 'zustand'
import {
  store,
  type State,
} from '@/features/editor/store/organization-unit/update'

export default function useUpdateStore<T>(selector: (state: State) => T) {
  return useStore(store, selector)
}
