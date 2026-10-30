import { createStore } from 'zustand/vanilla'
import {
  children,
  isOrganization,
  isSite,
  key,
} from '@/features/workspace/lib/units'
import type { Organization, Site, Unit } from '@/features/workspace/types/units'

export type State = {
  selection: string | null
  selectUnit: (unit: Unit) => void
  selectKey: (selection: string) => void
  getSelection: (
    sites: Site[],
    selection?: string | null,
  ) => { selected: Unit | undefined; ancestors: (Site | Organization)[] }
  reset: () => void
}

export const store = createStore<State>()((set, get, store) => ({
  selection: null,
  selectUnit: (unit) => get().selectKey(key(unit)),
  selectKey: (selection) => set({ selection }),
  getSelection: (sites, selection = get().selection) => {
    if (!selection) {
      return { selected: sites[0], ancestors: [] }
    }

    const pending: { unit: Unit; ancestors: (Site | Organization)[] }[] = []
    for (const site of sites) {
      pending.push({ unit: site, ancestors: [] })
    }

    while (pending.length) {
      const { unit, ancestors } = pending.pop()!
      if (key(unit) === selection) {
        return { selected: unit, ancestors }
      }
      if (!isSite(unit) && !isOrganization(unit)) continue

      for (const child of children(unit)) {
        pending.push({ unit: child, ancestors: [...ancestors, unit] })
      }
    }

    return { selected: undefined, ancestors: [] }
  },
  reset: () => set(store.getInitialState()),
}))
