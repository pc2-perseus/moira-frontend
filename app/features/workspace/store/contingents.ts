import { createStore } from 'zustand/vanilla'
import type { Drafts } from '@/features/workspace/types/contingents'

export type State = {
  drafts: Record<number, Drafts>
  generation: number
  setWeight: (
    nbsId: number,
    unitKey: string,
    budgetId: number,
    value: string,
    baseline?: string,
  ) => void
  remove: (nbsId: number, unitKey: string, budgetId: number) => void
  discard: (nbsId: number) => void
  prune: (nbsId: number, unitKeys: Set<string>) => void
  reset: () => void
}

function removeDraft(
  drafts: Record<number, Drafts>,
  nbsId: number,
  unitKey: string,
  budgetId: number,
) {
  const nbs = drafts[nbsId] ?? {}
  const unit = { ...nbs[unitKey] }
  delete unit[budgetId]
  const next = { ...nbs, [unitKey]: unit }
  if (!Object.keys(unit).length) {
    delete next[unitKey]
  }

  return { ...drafts, [nbsId]: next }
}

export const store = createStore<State>()((set) => ({
  drafts: {},
  generation: 0,
  setWeight: (nbsId, unitKey, budgetId, value, baseline) =>
    set((state) => {
      if (
        value === baseline ||
        (value && baseline && Number(value) === Number(baseline))
      ) {
        return { drafts: removeDraft(state.drafts, nbsId, unitKey, budgetId) }
      }
      const nbs = state.drafts[nbsId] ?? {}

      return {
        drafts: {
          ...state.drafts,
          [nbsId]: {
            ...nbs,
            [unitKey]: { ...nbs[unitKey], [budgetId]: value },
          },
        },
      }
    }),
  remove: (nbsId, unitKey, budgetId) =>
    set((state) => ({
      drafts: removeDraft(state.drafts, nbsId, unitKey, budgetId),
    })),
  discard: (nbsId) =>
    set((state) => {
      const drafts = { ...state.drafts }
      delete drafts[nbsId]

      return { drafts }
    }),
  prune: (nbsId, unitKeys) =>
    set((state) => {
      const nbs = state.drafts[nbsId]
      if (!nbs || Object.keys(nbs).every((unitKey) => unitKeys.has(unitKey))) {
        return state
      }
      const next = Object.fromEntries(
        Object.entries(nbs).filter(([unitKey]) => unitKeys.has(unitKey)),
      )

      return { drafts: { ...state.drafts, [nbsId]: next } }
    }),
  reset: () =>
    set((state) => ({ drafts: {}, generation: state.generation + 1 })),
}))
