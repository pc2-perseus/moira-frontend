import { afterEach, beforeEach, expect, it } from 'vitest'
import { store } from '@/features/workspace/store/select'
import type { Organization, Site } from '@/features/workspace/types/units'
import type { ResearchUnitRead } from '@/lib/api'

const research: ResearchUnitRead = {
  id: 1,
  name: 'Research',
  short_code: 'R',
  nbs_id: 1,
  parent_id: 2,
}
const child: Organization = {
  id: 2,
  name: 'Child',
  short_code: 'C',
  authorised_project_id: null,
  nbs_id: 1,
  parent_id: 1,
  org_units: [],
  research_units: [research],
}
const organization: Organization = {
  ...child,
  id: 1,
  name: 'Organization',
  parent_id: null,
  org_units: [child],
  research_units: [],
}
const rootResearch: ResearchUnitRead = {
  ...research,
  id: 3,
  parent_id: null,
}
const site: Site = {
  id: 1,
  name: 'Site',
  short_code: 'S',
  id_for_cid: '01',
  authorised_project_id: null,
  org_units: [organization],
  research_units: [rootResearch],
  betreiberstandorte: [],
}
const sites: Site[] = [
  { ...site, id: 9, org_units: [], research_units: [] },
  site,
]

beforeEach(() => store.getState().reset())
afterEach(() => store.getState().reset())

it('defaults to the first site, leaves empty or missing selections empty, and resets selection', () => {
  const { getSelection, selectKey, reset } = store.getState()
  expect(getSelection(sites)).toEqual({ selected: sites[0], ancestors: [] })
  expect(getSelection([])).toEqual({ selected: undefined, ancestors: [] })

  selectKey('research:404')
  expect(getSelection(sites)).toEqual({ selected: undefined, ancestors: [] })
  reset()
  expect(store.getState().selection).toBeNull()
  expect(getSelection(sites).selected).toBe(sites[0])
})

it('distinguishes unit kinds and resolves ancestor paths without changing selection during explicit lookups', () => {
  const { getSelection, selectUnit } = store.getState()
  selectUnit(research)
  expect(getSelection(sites)).toEqual({
    selected: research,
    ancestors: [site, organization, child],
  })
  expect(getSelection(sites, 'organization:1')).toEqual({
    selected: organization,
    ancestors: [site],
  })
  expect(getSelection(sites, 'site:1')).toEqual({
    selected: site,
    ancestors: [],
  })
  expect(getSelection(sites, 'research:3')).toEqual({
    selected: rootResearch,
    ancestors: [site],
  })
  expect(store.getState().selection).toBe('research:1')
})

it('resolves selection from refreshed records and leaves deleted records unselected', () => {
  const { getSelection, selectUnit } = store.getState()
  selectUnit(organization)
  expect(getSelection(sites).selected).toBe(organization)

  const renamed = { ...organization, name: 'Renamed organization' }
  const refreshed = { ...site, org_units: [renamed] }
  expect(getSelection([refreshed])).toEqual({
    selected: renamed,
    ancestors: [refreshed],
  })
  expect(getSelection([{ ...site, org_units: [] }])).toEqual({
    selected: undefined,
    ancestors: [],
  })
  expect(store.getState().selection).toBe('organization:1')
})
