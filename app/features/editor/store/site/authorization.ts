import { createStore } from 'zustand/vanilla'
import type { NbsRead } from '@/lib/api'

export type State = {
  editor: NbsRead | null
  setEditor: (editor: NbsRead | null) => void
  reset: () => void
}

export const store = createStore<State>()((set, _get, store) => ({
  editor: null,
  setEditor: (editor) => set({ editor }),
  reset: () => set(store.getInitialState()),
}))
