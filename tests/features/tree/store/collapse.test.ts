import { afterEach, beforeEach, expect, it } from 'vitest'
import { store } from '@/features/tree/store/collapse'

beforeEach(() => store.getState().reset())
afterEach(() => store.getState().reset())

it('toggles and resets collapsed branches without changing earlier snapshots', () => {
  const { toggle, reset } = store.getState()
  const initial = store.getState().collapsed
  toggle('organization-unit:10')
  const collapsed = store.getState().collapsed
  expect(collapsed).not.toBe(initial)
  expect(initial.size).toBe(0)
  expect(collapsed.has('organization-unit:10')).toBe(true)

  toggle('organization-unit:10')
  expect(store.getState().collapsed.size).toBe(0)
  expect(collapsed.has('organization-unit:10')).toBe(true)

  toggle('organization-unit:10')
  reset()
  expect(store.getState().collapsed.size).toBe(0)
})

it('reveals an ancestor path while preserving unrelated collapsed branches', () => {
  const { toggle, reveal } = store.getState()
  toggle('site:1')
  toggle('organization-unit:10')
  toggle('organization-unit:20')
  const previous = store.getState().collapsed

  reveal(['site:1', 'organization-unit:10'])

  expect([...store.getState().collapsed]).toEqual(['organization-unit:20'])
  expect([...previous]).toEqual([
    'site:1',
    'organization-unit:10',
    'organization-unit:20',
  ])
})
