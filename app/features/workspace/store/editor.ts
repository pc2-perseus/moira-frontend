import { createStore } from 'zustand/vanilla'
import type { Organization, Site } from '@/features/workspace/types/units'
import type { ResearchUnitRead } from '@/lib/api'

export type Editor =
  | { mode: 'create'; parent: Site | Organization }
  | { mode: 'authorisation'; site: Site }
  | {
      mode: 'edit' | 'delete'
      unit: Organization | ResearchUnitRead
      parent: Site | Organization
    }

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
