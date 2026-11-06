import { act, render } from '@testing-library/react'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { MemoryRouter } from 'react-router'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import Layout from '@/components/layout'
import { store as createStore } from '@/features/editor/store/organization-unit/create'
import { store as updateStore } from '@/features/editor/store/organization-unit/update'
import { store as deleteStore } from '@/features/editor/store/organization-unit/delete'
import { store as researchUnitCreateStore } from '@/features/editor/store/research-unit/create'
import { store as researchUnitUpdateStore } from '@/features/editor/store/research-unit/update'
import { store as researchUnitDeleteStore } from '@/features/editor/store/research-unit/delete'
import { store as collapseStore } from '@/features/tree/store/collapse'
import { store as authorizationStore } from '@/features/editor/store/site/authorization'

vi.mock('@/features/sidebar/components', () => ({ default: () => null }))

const editorStores = [
  createStore,
  updateStore,
  deleteStore,
  researchUnitCreateStore,
  researchUnitUpdateStore,
  researchUnitDeleteStore,
  authorizationStore,
]
const stores = [...editorStores, collapseStore]
beforeEach(() => stores.forEach((store) => store.getState().reset()))
afterEach(() => stores.forEach((store) => store.getState().reset()))

it('resets temporary UI state when leaving the shared layout', () => {
  const { unmount } = render(
    <QueryClientProvider client={new QueryClient()}>
      <MemoryRouter>
        <Layout />
      </MemoryRouter>
    </QueryClientProvider>,
  )
  act(() => {
    authorizationStore.getState().setEditor({
      id: 1,
      name: 'Main site',
      short_code: 'MAIN',
      id_for_cid: '01',
      authorised_project_id: null,
    })
    collapseStore.getState().toggle('site:1')
  })
  unmount()

  editorStores.forEach((store) => expect(store.getState().editor).toBeNull())
  expect(collapseStore.getState().collapsed.size).toBe(0)
})
