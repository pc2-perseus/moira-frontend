import { useStore } from 'zustand'
import {
  store,
  type State,
} from '@/features/editor/store/organization-unit/delete'

export default function useDeleteStore<T>(selector: (state: State) => T) {
  return useStore(store, selector)
}
