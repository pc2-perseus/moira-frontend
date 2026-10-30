import { useStore } from 'zustand'
import { store } from '@/features/workspace/store/editor'
import type { State } from '@/features/workspace/store/editor'

export default function useEditorStore<T>(selector: (state: State) => T) {
  return useStore(store, selector)
}
