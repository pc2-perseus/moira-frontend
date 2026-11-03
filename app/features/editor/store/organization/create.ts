import { createStore } from 'zustand/vanilla'

export type Editor = { siteId: number; parentId: number | null }

export type State = {
  editor: Editor | null
  setEditor: (editor: Editor | null) => void
  reset: () => void
}

export const store = createStore<State>()((set, _get, store) => ({
  editor: null,
  setEditor: (editor) => set({ editor }),
  reset: () => set(store.getInitialState()),
}))
