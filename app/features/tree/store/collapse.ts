import { createStore } from 'zustand/vanilla'

export type State = {
  collapsed: ReadonlySet<string>
  toggle: (key: string) => void
  reveal: (keys: string[]) => void
  reset: () => void
}

export const store = createStore<State>()((set, _get, store) => ({
  collapsed: new Set<string>(),
  toggle: (key) =>
    set((state) => {
      const collapsed = new Set(state.collapsed)
      if (collapsed.has(key)) {
        collapsed.delete(key)
      } else {
        collapsed.add(key)
      }

      return { collapsed }
    }),
  reveal: (keys) =>
    set((state) => ({
      collapsed: new Set(
        [...state.collapsed].filter((key) => !keys.includes(key)),
      ),
    })),
  reset: () => set(store.getInitialState()),
}))
