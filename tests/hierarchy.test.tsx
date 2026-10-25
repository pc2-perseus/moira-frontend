import type { ReactNode } from 'react'
import { act, renderHook, waitFor } from '@testing-library/react'
import { QueryClientProvider } from '@tanstack/react-query'
import { beforeEach, expect, it, vi } from 'vitest'
import {
  getBetreiberstandorteGet,
  getNbsGet,
  getOrgUnitsForNbsOfUserOrgUnitGet,
  getResearchUnitsForNbsOfUserResearchUnitGet,
} from '@/lib/api'
import type { OrgUnitRead, ResearchUnitRead } from '@/lib/api'
import useHierarchy from '@/features/workspace/hooks/useHierarchy'
import { children, key, type Unit } from '@/features/workspace/lib/units'
import { createQueryClient } from '@/lib/query-client'

vi.mock('@/lib/api', () => ({
  getNbsGet: vi.fn(),
  getOrgUnitsForNbsOfUserOrgUnitGet: vi.fn(),
  getResearchUnitsForNbsOfUserResearchUnitGet: vi.fn(),
  getBetreiberstandorteGet: vi.fn(),
}))

const site = { id: 1, name: 'Site', short_code: 'S', id_for_cid: '01' }

function load() {
  const client = createQueryClient()
  const wrapper = ({ children }: { children: ReactNode }) => (
    <QueryClientProvider client={client}>{children}</QueryClientProvider>
  )
  return renderHook(() => useHierarchy(), { wrapper })
}

function walk(unit: Unit): Unit[] {
  return [unit, ...children(unit).flatMap(walk)]
}

beforeEach(() => {
  vi.mocked(getNbsGet)
    .mockReset()
    .mockResolvedValue({ data: { nbs: [site] } } as never)
  vi.mocked(getOrgUnitsForNbsOfUserOrgUnitGet)
    .mockReset()
    .mockResolvedValue({ data: { 'org-units': [] } } as never)
  vi.mocked(getResearchUnitsForNbsOfUserResearchUnitGet)
    .mockReset()
    .mockResolvedValue({ data: { 'research-units': [] } } as never)
  vi.mocked(getBetreiberstandorteGet)
    .mockReset()
    .mockResolvedValue({ data: { betreiberstandorte: [] } } as never)
})

it('attaches unordered deep records, sorts siblings with ID ties, and leaves API records unchanged', async () => {
  const orgs: OrgUnitRead[] = [
    { id: 4, name: 'Deep', short_code: 'D', nbs_id: 1, parent_id: 3 },
    { id: 3, name: 'Child', short_code: 'C', nbs_id: 1, parent_id: 1 },
    { id: 2, name: 'alpha', short_code: 'A2', nbs_id: 1, parent_id: null },
    { id: 1, name: 'Alpha', short_code: 'A1', nbs_id: 1, parent_id: null },
  ]
  const research: ResearchUnitRead[] = [
    { id: 2, name: 'same', short_code: 'R2', nbs_id: 1, parent_id: 4 },
    { id: 1, name: 'Same', short_code: 'R1', nbs_id: 1, parent_id: 4 },
  ]
  const providers = [
    { id: 2, name: 'Zulu', short_code: 'Z', id_for_cid: '02' },
    { id: 1, name: 'Alpha', short_code: 'A', id_for_cid: '01' },
  ]
  const before = structuredClone({ orgs, research, providers })
  vi.mocked(getOrgUnitsForNbsOfUserOrgUnitGet).mockResolvedValue({
    data: { 'org-units': orgs },
  } as never)
  vi.mocked(getResearchUnitsForNbsOfUserResearchUnitGet).mockResolvedValue({
    data: { 'research-units': research },
  } as never)
  vi.mocked(getBetreiberstandorteGet).mockResolvedValue({
    data: { betreiberstandorte: providers },
  } as never)
  const { result } = load()
  await waitFor(() => expect(result.current.isSuccess).toBe(true))
  const root = result.current.data![0]!
  expect(walk(root).map(key)).toEqual([
    'site:1',
    'organization:1',
    'organization:3',
    'organization:4',
    'research:1',
    'research:2',
    'organization:2',
  ])
  expect(root.betreiberstandorte.map((provider) => provider.id)).toEqual([1, 2])
  expect({ orgs, research, providers }).toEqual(before)
})

it('roots cyclic, orphaned, and cross-site organization links without losing or duplicating records', async () => {
  const orgs: OrgUnitRead[] = [
    { id: 1, name: 'A', short_code: 'A', nbs_id: 1, parent_id: 2 },
    { id: 2, name: 'B', short_code: 'B', nbs_id: 1, parent_id: 1 },
    { id: 3, name: 'C', short_code: 'C', nbs_id: 1, parent_id: 1 },
    { id: 4, name: 'D', short_code: 'D', nbs_id: 1, parent_id: 999 },
    { id: 5, name: 'E', short_code: 'E', nbs_id: 1, parent_id: 20 },
  ]
  const second = { ...site, id: 2, name: 'Other', id_for_cid: '02' }
  vi.mocked(getNbsGet).mockResolvedValue({
    data: { nbs: [site, second] },
  } as never)
  vi.mocked(getOrgUnitsForNbsOfUserOrgUnitGet).mockImplementation(
    async (options) =>
      ({
        data: {
          'org-units':
            options.query.nbs_id === 1
              ? orgs
              : [
                  {
                    id: 20,
                    name: 'Other parent',
                    short_code: 'O',
                    nbs_id: 2,
                    parent_id: null,
                  },
                ],
        },
      }) as never,
  )
  const { result } = load()
  await waitFor(() => expect(result.current.isSuccess).toBe(true))
  const root = result.current.data!.find((entry) => entry.id === 1)!
  expect(root.org_units.map((org) => org.id)).toEqual([1, 2, 3, 4, 5])
  expect(walk(root).map(key)).toEqual([
    'site:1',
    'organization:1',
    'organization:2',
    'organization:3',
    'organization:4',
    'organization:5',
  ])
  expect(result.current.data!.map((entry) => entry.id)).toEqual([2, 1])
  for (const request of [
    getOrgUnitsForNbsOfUserOrgUnitGet,
    getResearchUnitsForNbsOfUserResearchUnitGet,
    getBetreiberstandorteGet,
  ]) {
    expect(request).toHaveBeenCalledWith({
      query: { nbs_id: 1 },
      throwOnError: true,
    })
    expect(request).toHaveBeenCalledWith({
      query: { nbs_id: 2 },
      throwOnError: true,
    })
  }
})

it('starts all resource lists in parallel and stays pending until all have finished', async () => {
  let orgs!: (value: never) => void
  let research!: (value: never) => void
  let providers!: (value: never) => void
  vi.mocked(getOrgUnitsForNbsOfUserOrgUnitGet).mockReturnValue(
    new Promise<never>((resolve) => {
      orgs = resolve
    }),
  )
  vi.mocked(getResearchUnitsForNbsOfUserResearchUnitGet).mockReturnValue(
    new Promise<never>((resolve) => {
      research = resolve
    }),
  )
  vi.mocked(getBetreiberstandorteGet).mockReturnValue(
    new Promise<never>((resolve) => {
      providers = resolve
    }),
  )
  const { result } = load()
  await waitFor(() => expect(getBetreiberstandorteGet).toHaveBeenCalledOnce())
  expect(getOrgUnitsForNbsOfUserOrgUnitGet).toHaveBeenCalledOnce()
  expect(getResearchUnitsForNbsOfUserResearchUnitGet).toHaveBeenCalledOnce()
  await act(async () => {
    orgs({ data: { 'org-units': [] } } as never)
    research({ data: { 'research-units': [] } } as never)
  })
  expect(result.current.isPending).toBe(true)
  expect(result.current.data).toBeUndefined()
  await act(async () =>
    providers({ data: { betreiberstandorte: [] } } as never),
  )
  await waitFor(() => expect(result.current.isSuccess).toBe(true))
})

it.each(['organizations', 'research', 'providers'])(
  'retries the entire workspace after a failed %s request',
  async (resource) => {
    const request =
      resource === 'organizations'
        ? getOrgUnitsForNbsOfUserOrgUnitGet
        : resource === 'research'
          ? getResearchUnitsForNbsOfUserResearchUnitGet
          : getBetreiberstandorteGet
    vi.mocked(request).mockRejectedValueOnce(new Error('Unavailable'))
    const { result } = load()
    await waitFor(() => expect(result.current.isError).toBe(true))
    expect(result.current.data).toBeUndefined()
    await act(async () => {
      await result.current.refetch()
    })
    await waitFor(() => expect(result.current.isSuccess).toBe(true))
    for (const endpoint of [
      getNbsGet,
      getOrgUnitsForNbsOfUserOrgUnitGet,
      getResearchUnitsForNbsOfUserResearchUnitGet,
      getBetreiberstandorteGet,
    ]) {
      expect(endpoint).toHaveBeenCalledTimes(2)
    }
  },
)

it('reports invalid research parents as loading errors', async () => {
  vi.mocked(getResearchUnitsForNbsOfUserResearchUnitGet).mockResolvedValue({
    data: {
      'research-units': [
        { id: 1, name: 'Invalid', short_code: 'I', nbs_id: 1, parent_id: 999 },
      ],
    },
  } as never)
  const { result } = load()
  await waitFor(() => expect(result.current.isError).toBe(true))
  expect(result.current.error?.message).toContain(
    'requires a parent in its NBS',
  )
  expect(result.current.data).toBeUndefined()
})
