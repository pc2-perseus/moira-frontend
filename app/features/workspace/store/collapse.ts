import { createStore } from 'zustand/vanilla'
import { key } from '@/features/workspace/lib/units'
import type { Unit } from '@/features/workspace/types/units'

export type State = {
  collapsed: ReadonlySet<string>
  toggleUnit: (unit: Unit) => void
  revealUnit: (ancestors: readonly string[]) => void
  reset: () => void
}

export const store = createStore<State>()((set, _get, store) => ({
  collapsed: new Set<string>(),
  toggleUnit: (unit) =>
    set((state) => {
      const collapsed = new Set(state.collapsed)
      if (collapsed.has(key(unit))) collapsed.delete(key(unit))
      else collapsed.add(key(unit))

      return { collapsed }
    }),
  revealUnit: (ancestors) => {
    const visible = new Set(ancestors)
    set((state) => ({
      collapsed: new Set([...state.collapsed].filter((id) => !visible.has(id))),
    }))
  },
  reset: () => set(store.getInitialState()),
}))
