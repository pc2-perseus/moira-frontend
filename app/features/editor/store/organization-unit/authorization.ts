import { createStore } from 'zustand/vanilla'
import type { OrgUnitRead as OrganizationUnitRead } from '@/lib/api'

export type State = {
  editor: OrganizationUnitRead | null
  setEditor: (editor: OrganizationUnitRead | null) => void
  reset: () => void
}

export const store = createStore<State>()((set, _get, store) => ({
  editor: null,
  setEditor: (editor) => set({ editor }),
  reset: () => set(store.getInitialState()),
}))
