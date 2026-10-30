import { createStore } from 'zustand/vanilla'

export type State = {
  filter: string
  setFilter: (filter: string) => void
  reset: () => void
}

export const store = createStore<State>()((set, _get, store) => ({
  filter: '',
  setFilter: (filter) => set({ filter }),
  reset: () => set(store.getInitialState()),
}))
