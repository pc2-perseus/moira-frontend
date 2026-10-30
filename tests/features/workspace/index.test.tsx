import { render } from '@testing-library/react'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import Workspace from '@/features/workspace'
import { store as selectStore } from '@/features/workspace/store/select'
import { store as editorStore } from '@/features/workspace/store/editor'
import { store as filterStore } from '@/features/workspace/store/filter'
import { store as collapseStore } from '@/features/workspace/store/collapse'
import { store as contingentStore } from '@/features/workspace/store/contingents'
import type { Site } from '@/features/workspace/types/units'

vi.mock('@/features/workspace/components/content', () => ({
  default: () => null,
}))

const stores = [
  selectStore,
  editorStore,
  filterStore,
  collapseStore,
  contingentStore,
]
const site: Site = {
  id: 1,
  name: 'Site',
  short_code: 'S',
  id_for_cid: '01',
  org_units: [],
  research_units: [],
  betreiberstandorte: [],
}

beforeEach(() => stores.forEach((store) => store.getState().reset()))
afterEach(() => stores.forEach((store) => store.getState().reset()))

it('preserves selection and resets temporary state when leaving the workspace', () => {
  const { unmount } = render(<Workspace />)
  selectStore.getState().selectUnit(site)
  editorStore.getState().setEditor({ mode: 'create', parent: site })
  filterStore.getState().setFilter('Site')
  collapseStore.getState().toggleUnit(site)
  contingentStore.getState().setWeight(1, 'organization:10', 40, '2')

  unmount()

  expect(selectStore.getState().selection).toBe('site:1')
  expect(editorStore.getState().editor).toBeNull()
  expect(filterStore.getState().filter).toBe('')
  expect(collapseStore.getState().collapsed.size).toBe(0)
  expect(contingentStore.getState().drafts).toEqual({})
})
