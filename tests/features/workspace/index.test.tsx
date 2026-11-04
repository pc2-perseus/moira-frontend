import { render } from '@testing-library/react'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import Workspace from '@/features/workspace'
import { store as selectStore } from '@/features/workspace/store/select'
import { store as editorStore } from '@/features/workspace/store/editor'
import { store as filterStore } from '@/features/workspace/store/filter'
import { store as collapseStore } from '@/features/workspace/store/collapse'
import type { Site } from '@/features/workspace/types/units'

vi.mock('@/features/workspace/components/content', () => ({
  default: () => null,
}))

const stores = [selectStore, editorStore, filterStore, collapseStore]
const site: Site = {
  id: 1,
  name: 'Site',
  short_code: 'S',
  id_for_cid: '01',
  authorised_project_id: null,
  org_units: [],
  research_units: [],
  betreiberstandorte: [],
}

beforeEach(() => stores.forEach((store) => store.getState().reset()))
afterEach(() => stores.forEach((store) => store.getState().reset()))

it('resets all four stores when leaving the workspace', () => {
  const { unmount } = render(<Workspace />)
  selectStore.getState().selectUnit(site)
  editorStore.getState().setEditor({ mode: 'create', parent: site })
  filterStore.getState().setFilter('Site')
  collapseStore.getState().toggleUnit(site)

  unmount()

  expect(selectStore.getState().selection).toBeNull()
  expect(editorStore.getState().editor).toBeNull()
  expect(filterStore.getState().filter).toBe('')
  expect(collapseStore.getState().collapsed.size).toBe(0)
})
