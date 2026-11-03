import { createStore } from 'zustand/vanilla'
import type { OrgUnitRead } from '@/lib/api'

export type State = {
  editor: OrgUnitRead | null
  setEditor: (editor: OrgUnitRead | null) => void
  reset: () => void
}

export const store = createStore<State>()((set, _get, store) => ({
  editor: null,
  setEditor: (editor) => set({ editor }),
  reset: () => set(store.getInitialState()),
}))
