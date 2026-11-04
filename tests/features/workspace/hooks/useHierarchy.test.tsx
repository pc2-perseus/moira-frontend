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
import { children, key } from '@/features/workspace/lib/units'
import type { Unit } from '@/features/workspace/types/units'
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
    {
      id: 4,
      name: 'Deep',
      short_code: 'D',
      authorised_project_id: null,
      nbs_id: 1,
      parent_id: 3,
    },
    {
      id: 3,
      name: 'Child',
      short_code: 'C',
      authorised_project_id: null,
      nbs_id: 1,
      parent_id: 1,
    },
    {
      id: 2,
      name: 'alpha',
      short_code: 'A2',
      authorised_project_id: null,
      nbs_id: 1,
      parent_id: null,
    },
    {
      id: 1,
      name: 'Alpha',
      short_code: 'A1',
      authorised_project_id: null,
      nbs_id: 1,
      parent_id: null,
    },
  ]
  const research: ResearchUnitRead[] = [
    { id: 2, name: 'same', short_code: 'R2', nbs_id: 1, parent_id: 4 },
    { id: 1, name: 'Same', short_code: 'R1', nbs_id: 1, parent_id: 4 },
    {
      id: 3,
      name: 'Root research',
      short_code: 'R3',
      nbs_id: 1,
      parent_id: null,
    },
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
    'research:3',
  ])
  expect(root.betreiberstandorte.map((provider) => provider.id)).toEqual([1, 2])
  expect({ orgs, research, providers }).toEqual(before)
})

it('reports a failed resource request and recovers when the workspace is retried', async () => {
  vi.mocked(getOrgUnitsForNbsOfUserOrgUnitGet).mockRejectedValueOnce(
    new Error('Unavailable'),
  )
  const { result } = load()
  await waitFor(() => expect(result.current.isError).toBe(true))
  expect(result.current.data).toBeUndefined()

  await act(async () => {
    await result.current.refetch()
  })

  await waitFor(() => expect(result.current.isSuccess).toBe(true))
  expect(result.current.data![0]!.id).toBe(site.id)
  expect(getOrgUnitsForNbsOfUserOrgUnitGet).toHaveBeenCalledTimes(2)
})
