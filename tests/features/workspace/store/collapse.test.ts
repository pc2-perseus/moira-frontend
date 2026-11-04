import { afterEach, beforeEach, expect, it } from 'vitest'
import { store } from '@/features/workspace/store/collapse'
import type { Organization, Site } from '@/features/workspace/types/units'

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
const organization: Organization = {
  id: 10,
  name: 'Organization',
  short_code: 'O',
  authorised_project_id: null,
  nbs_id: 1,
  parent_id: null,
  org_units: [],
  research_units: [],
}

beforeEach(() => store.getState().reset())
afterEach(() => store.getState().reset())

it('toggles and resets collapsed branches without changing earlier snapshots', () => {
  const { toggleUnit, reset } = store.getState()
  const initial = store.getState().collapsed
  toggleUnit(organization)
  const collapsed = store.getState().collapsed
  expect(collapsed).not.toBe(initial)
  expect(initial.size).toBe(0)
  expect(collapsed.has('organization:10')).toBe(true)

  toggleUnit(organization)
  expect(store.getState().collapsed.size).toBe(0)
  expect(collapsed.has('organization:10')).toBe(true)

  toggleUnit(organization)
  reset()
  expect(store.getState().collapsed.size).toBe(0)
})

it('reveals an ancestor path while preserving unrelated collapsed branches', () => {
  const { toggleUnit, revealUnit } = store.getState()
  toggleUnit(site)
  toggleUnit(organization)
  toggleUnit({ ...organization, id: 20 })
  const previous = store.getState().collapsed

  revealUnit(['site:1', 'organization:10'])

  expect([...store.getState().collapsed]).toEqual(['organization:20'])
  expect([...previous]).toEqual([
    'site:1',
    'organization:10',
    'organization:20',
  ])
})
