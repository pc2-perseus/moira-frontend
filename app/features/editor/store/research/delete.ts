import { createStore } from 'zustand/vanilla'
import type { ResearchUnitRead } from '@/lib/api'

export type State = {
  editor: ResearchUnitRead | null
  setEditor: (editor: ResearchUnitRead | null) => void
  reset: () => void
}

export const store = createStore<State>()((set, _get, store) => ({
  editor: null,
  setEditor: (editor) => set({ editor }),
  reset: () => set(store.getInitialState()),
}))
