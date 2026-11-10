import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { act, render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { QueryClient } from '@tanstack/react-query'
import { createMemoryRouter, RouterProvider } from 'react-router'
import {
  createOrgunitOrgUnitPost as createOrganizationUnit,
  createResearchUnitResearchUnitPost,
  deleteOrgUnitOrgUnitIdDelete as deleteOrganizationUnit,
  deleteResearchUnitResearchUnitIdDelete,
  getNbsGet,
  getNbsNbsIdGet,
  getOrgUnitOrgUnitIdGet as getOrganizationUnit,
  getResearchUnitResearchUnitIdGet,
  getBetreiberstandorteGet,
  getContingentsContingentGet,
  getNbsContingentsNbsContingentGet,
  getResourcesResourceGet,
  getOrgUnitsForNbsOfUserOrgUnitGet as getOrganizationUnits,
  getResearchUnitsForNbsOfUserResearchUnitGet,
  meSecurityMeGet,
  updateOrgUnitOrgUnitIdPut as updateOrganizationUnit,
  updateResearchUnitResearchUnitIdPut,
} from '@/lib/api'
import type {
  OrgUnitRead as OrganizationUnitRead,
  ResearchUnitRead,
} from '@/lib/api'
import App from '@/root'
import Layout from '@/components/layout'
import Home from '@/routes/home'
import Site from '@/routes/site'
import OrganizationUnit from '@/routes/organization-unit'
import ResearchUnit from '@/routes/research-unit'
import Login from '@/routes/login'
import { store as editorStore } from '@/features/editor/store/organization-unit/update'
import { store as createStore } from '@/features/editor/store/organization-unit/create'
import { store as deleteStore } from '@/features/editor/store/organization-unit/delete'
import { store as researchUnitCreateStore } from '@/features/editor/store/research-unit/create'
import { store as researchUnitUpdateStore } from '@/features/editor/store/research-unit/update'
import { store as researchUnitDeleteStore } from '@/features/editor/store/research-unit/delete'
import { store as collapseStore } from '@/features/tree/store/collapse.ts'

vi.mock('@/lib/api', () => ({
  meSecurityMeGet: vi.fn(),
  getNbsGet: vi.fn(),
  getNbsNbsIdGet: vi.fn(),
  getOrgUnitOrgUnitIdGet: vi.fn(),
  getResearchUnitResearchUnitIdGet: vi.fn(),
  getBetreiberstandorteGet: vi.fn(),
  getContingentsContingentGet: vi.fn(),
  getNbsContingentsNbsContingentGet: vi.fn(),
  getResourcesResourceGet: vi.fn(),
  getOrgUnitsForNbsOfUserOrgUnitGet: vi.fn(),
  getResearchUnitsForNbsOfUserResearchUnitGet: vi.fn(),
  createOrgunitOrgUnitPost: vi.fn(),
  createResearchUnitResearchUnitPost: vi.fn(),
  updateOrgUnitOrgUnitIdPut: vi.fn(),
  updateResearchUnitResearchUnitIdPut: vi.fn(),
  deleteOrgUnitOrgUnitIdDelete: vi.fn(),
  deleteResearchUnitResearchUnitIdDelete: vi.fn(),
  setAuthorizedGroupIdNbsIdAuthorizedGroupIdPut: vi.fn(),
}))

const site = {
  id: 1,
  name: 'Main site',
  short_code: 'MAIN',
  id_for_cid: '01',
  authorized_group_id: null,
}
const otherSite = {
  id: 2,
  name: 'Other site',
  short_code: 'OTHER',
  id_for_cid: '02',
  authorized_group_id: null,
}
let organizationUnits: OrganizationUnitRead[]
let researchUnits: ResearchUnitRead[]

function renderApp(initialEntry = '/') {
  const router = createMemoryRouter(
    [
      {
        path: '/',
        element: <App />,
        children: [
          {
            element: <Layout />,
            children: [
              { index: true, element: <Home /> },
              { path: 'site/:id', element: <Site /> },
              { path: 'organization-unit/:id', element: <OrganizationUnit /> },
              { path: 'research-unit/:id', element: <ResearchUnit /> },
            ],
          },
          { path: 'login', element: <Login /> },
        ],
      },
    ],
    { initialEntries: [initialEntry] },
  )
  const { unmount } = render(<RouterProvider router={router} />)

  return { router, unmount }
}

async function choose(name: string) {
  const nav = screen.getAllByRole('navigation')[0]!
  await userEvent.click(within(nav).getByRole('link', { name }))
  await screen.findByRole('heading', { name })
}

async function add(parent = site.name, kind = 'Organization unit') {
  await userEvent.click(
    await screen.findByRole('button', { name: `Add unit to ${parent}` }),
  )

  await userEvent.click(await screen.findByRole('menuitem', { name: kind }))

  return screen.findByRole('dialog', { name: `Create ${kind.toLowerCase()}` })
}

async function fill(
  dialog: ReturnType<typeof screen.getByRole>,
  name = 'New unit',
  code = 'NEW',
) {
  await userEvent.clear(within(dialog).getByLabelText('Name'))
  await userEvent.type(within(dialog).getByLabelText('Name'), name)
  await userEvent.clear(within(dialog).getByLabelText('Short code'))
  await userEvent.type(within(dialog).getByLabelText('Short code'), code)
}

beforeEach(() => {
  vi.resetAllMocks()
  vi.spyOn(window, 'matchMedia').mockImplementation((query) => ({
    matches: false,
    media: query,
    onchange: null,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    addListener: vi.fn(),
    removeListener: vi.fn(),
    dispatchEvent: vi.fn(),
  }))
  vi.stubEnv('VITE_API_URL', 'https://api.moira.test')
  organizationUnits = [
    {
      id: 10,
      name: 'Institute',
      short_code: 'INST',
      authorized_group_id: null,
      nbs_id: 1,
      parent_id: null,
    },
    {
      id: 11,
      name: 'Department',
      short_code: 'DEP',
      nbs_id: 1,
      parent_id: 10,
      authorized_group_id: '000123',
    },
    {
      id: 20,
      name: 'Other Institute',
      short_code: 'OI',
      authorized_group_id: null,
      nbs_id: 2,
      parent_id: null,
    },
  ]
  researchUnits = [
    {
      id: 100,
      name: 'Nested research',
      short_code: 'NR',
      nbs_id: 1,
      parent_id: 11,
    },
    {
      id: 1,
      name: 'Root research',
      short_code: 'RR',
      nbs_id: 1,
      parent_id: null,
    },
  ]
  vi.mocked(meSecurityMeGet).mockResolvedValue({
    data: {
      user: {
        name: 'User',
        email: 'user@example.com',
        nbs_access: { '01': ['01'], '02': ['02'] },
      },
    },
  } as never)
  vi.mocked(getNbsGet).mockResolvedValue({
    data: { nbs: [site, otherSite] },
  } as never)
  vi.mocked(getNbsNbsIdGet).mockImplementation(
    async (options) =>
      ({
        data: {
          nbs: [site, otherSite].find((unit) => unit.id === options.path.id),
        },
      }) as never,
  )
  vi.mocked(getOrganizationUnit).mockImplementation(
    async (options) =>
      ({
        data: {
          'org-unit': organizationUnits.find(
            (unit) => unit.id === options.path.id,
          ),
        },
      }) as never,
  )
  vi.mocked(getResearchUnitResearchUnitIdGet).mockImplementation(
    async (options) =>
      ({
        data: {
          'research-unit': researchUnits.find(
            (unit) => unit.id === options.path.id,
          ),
        },
      }) as never,
  )
  vi.mocked(getBetreiberstandorteGet).mockResolvedValue({
    data: { betreiberstandorte: [] },
  } as never)
  vi.mocked(getContingentsContingentGet).mockResolvedValue({
    data: { contingents: [] },
  } as never)
  vi.mocked(getNbsContingentsNbsContingentGet).mockResolvedValue({
    data: { nbs_contingents: [] },
  } as never)
  vi.mocked(getResourcesResourceGet).mockResolvedValue({
    data: { resources: [] },
  } as never)
  vi.mocked(getOrganizationUnits).mockImplementation(
    async (options) =>
      ({
        data: {
          'org-units': organizationUnits.filter(
            (unit) => unit.nbs_id === options.query.nbs_id,
          ),
        },
      }) as never,
  )
  vi.mocked(getResearchUnitsForNbsOfUserResearchUnitGet).mockImplementation(
    async (options) =>
      ({
        data: {
          'research-units': researchUnits.filter(
            (unit) => unit.nbs_id === options.query.nbs_id,
          ),
        },
      }) as never,
  )
  vi.mocked(createOrganizationUnit).mockImplementation(async (options) => {
    const unit = {
      ...options.body,
      authorized_group_id: options.body.authorized_group_id ?? null,
      parent_id: options.body.parent_id ?? null,
      id: 90,
      nbs_id: options.query.nbs_id,
    }
    organizationUnits.push(unit)

    return { data: { 'org-unit': unit } } as never
  })
  vi.mocked(createResearchUnitResearchUnitPost).mockImplementation(
    async (options) => {
      const unit = {
        ...options.body,
        parent_id: options.body.parent_id ?? null,
        id: 90,
        nbs_id: options.query.nbs_id,
      }
      researchUnits.push(unit)

      return { data: { 'research-unit': unit } } as never
    },
  )
  vi.mocked(updateOrganizationUnit).mockImplementation(async (options) => {
    const unit = {
      ...organizationUnits.find((unit) => unit.id === options.path.id)!,
      ...options.body,
    }
    organizationUnits = organizationUnits.map((entry) =>
      entry.id === unit.id ? unit : entry,
    )

    return { data: { 'org-unit': unit } } as never
  })
  vi.mocked(updateResearchUnitResearchUnitIdPut).mockImplementation(
    async (options) => {
      const unit = {
        ...researchUnits.find((unit) => unit.id === options.path.id)!,
        ...options.body,
      }
      researchUnits = researchUnits.map((entry) =>
        entry.id === unit.id ? unit : entry,
      )

      return { data: { 'research-unit': unit } } as never
    },
  )
  vi.mocked(deleteOrganizationUnit).mockImplementation(async (options) => {
    const removed = options.path.id === 10 ? [10, 11] : [options.path.id]
    organizationUnits = organizationUnits.filter(
      (unit) => !removed.includes(unit.id),
    )
    researchUnits = researchUnits.filter(
      (unit) => unit.parent_id === null || !removed.includes(unit.parent_id),
    )

    return { data: undefined } as never
  })
  vi.mocked(deleteResearchUnitResearchUnitIdDelete).mockImplementation(
    async (options) => {
      researchUnits = researchUnits.filter(
        (unit) => unit.id !== options.path.id,
      )

      return { data: undefined } as never
    },
  )
})

afterEach(() => {
  vi.restoreAllMocks()
  vi.unstubAllEnvs()
})

it.each([
  { parent: 'Department', parentId: 11, kind: 'Organization unit' },
  { parent: otherSite.name, parentId: null, kind: 'Research unit' },
])(
  'creates a $kind under $parent, reveals it, and selects the refreshed record',
  async ({ parent, parentId, kind }) => {
    const { router } = renderApp()
    await screen.findByRole('link', { name: 'Nested research' })
    const dialog = await add(parent, kind)
    if (parent === 'Department') {
      act(() => collapseStore.getState().toggle('organization-unit:10'))
    }
    expect(within(dialog).queryByText(/^Parent:/)).not.toBeInTheDocument()
    expect(within(dialog).getByRole('button', { name: 'Save' })).toBeDisabled()
    await fill(dialog, '  New unit  ', '  NEW  ')
    if (kind === 'Organization unit') {
      const field = within(dialog).getByLabelText('Authorized group ID')
      await userEvent.type(field, '123')
      expect(
        within(dialog).getByRole('button', { name: 'Save' }),
      ).toBeDisabled()
      expect(
        await within(dialog).findByText('Enter exactly 6 digits.'),
      ).toBeInTheDocument()
      await userEvent.clear(field)
      await userEvent.type(field, '000456')
    } else {
      expect(
        within(dialog).queryByLabelText('Authorized group ID'),
      ).not.toBeInTheDocument()
    }
    expect(within(dialog).queryByRole('radio')).not.toBeInTheDocument()
    expect(within(dialog).getByLabelText('Name')).toHaveValue('  New unit  ')
    expect(within(dialog).getByLabelText('Short code')).toHaveValue('  NEW  ')
    await userEvent.click(within(dialog).getByRole('button', { name: 'Save' }))
    expect(
      await screen.findByRole('heading', { name: 'New unit' }),
    ).toBeInTheDocument()
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(
      within(screen.getAllByRole('navigation')[0]!).getByRole('link', {
        name: 'New unit',
      }),
    ).toBeInTheDocument()
    const request =
      kind === 'Organization unit'
        ? createOrganizationUnit
        : createResearchUnitResearchUnitPost
    expect(request).toHaveBeenCalledExactlyOnceWith({
      query: { nbs_id: parent === otherSite.name ? 2 : 1 },
      body: {
        name: 'New unit',
        short_code: 'NEW',
        parent_id: parentId,
        ...(kind === 'Organization unit' && {
          authorized_group_id: '000456',
        }),
      },
      throwOnError: true,
    })
    if (kind === 'Research unit') {
      expect(
        screen.queryByRole('button', { name: 'Add unit to New unit' }),
      ).not.toBeInTheDocument()
    }
    expect(router.state.location.pathname).toBe(
      kind === 'Organization unit'
        ? '/organization-unit/90'
        : '/research-unit/90',
    )
  },
)

it.each([
  {
    name: 'Department',
    id: 11,
    kind: 'organization-unit',
    title: 'Edit organization unit',
    parentId: 10,
    shortCode: 'DEP',
  },
  {
    name: 'Root research',
    id: 1,
    kind: 'research-unit',
    title: 'Edit research unit',
    parentId: null,
    shortCode: 'RR',
  },
])(
  'edits $name without changing its short code, type, or parent',
  async ({ name, id, kind, title, parentId, shortCode }) => {
    const { router } = renderApp('/' + kind + '/' + id)
    await screen.findByRole('heading', { name })
    expect(router.state.location.pathname).toBe('/' + kind + '/' + id)
    await userEvent.click(screen.getByRole('button', { name: 'Edit' }))
    const dialog = await screen.findByRole('dialog', {
      name: title,
    })
    expect(within(dialog).queryByText(/^Parent:/)).not.toBeInTheDocument()
    expect(within(dialog).getByLabelText('Name')).toHaveValue(name)
    expect(
      within(dialog).queryByLabelText('Short code'),
    ).not.toBeInTheDocument()
    expect(
      within(dialog).queryByLabelText('Authorized group ID'),
    ).not.toBeInTheDocument()
    expect(within(dialog).queryByRole('radio')).not.toBeInTheDocument()
    await userEvent.clear(within(dialog).getByLabelText('Name'))
    expect(within(dialog).getByRole('button', { name: 'Save' })).toBeDisabled()
    await userEvent.type(within(dialog).getByLabelText('Name'), '  Renamed  ')
    await userEvent.click(within(dialog).getByRole('button', { name: 'Save' }))
    await screen.findByRole('heading', { name: 'Renamed' })
    expect(screen.getAllByText(shortCode).length).toBeGreaterThan(0)
    const request =
      kind === 'organization-unit'
        ? updateOrganizationUnit
        : updateResearchUnitResearchUnitIdPut
    expect(request).toHaveBeenCalledExactlyOnceWith({
      query: { nbs_id: 1 },
      path: { id },
      body: {
        name: 'Renamed',
        parent_id: parentId,
        ...(kind === 'organization-unit' && {
          authorized_group_id: '000123',
        }),
      },
      throwOnError: true,
    })
    if (kind === 'organization-unit') {
      expect(await screen.findByText('000123')).toBeInTheDocument()
      await userEvent.click(screen.getByRole('button', { name: 'Change' }))
      const edit = await screen.findByRole('dialog', {
        name: 'Authorized group ID',
      })
      expect(within(edit).getByLabelText('Authorized group ID')).toHaveValue(
        '000123',
      )
      expect(within(edit).queryByLabelText('Name')).not.toBeInTheDocument()
      expect(
        within(edit).queryByLabelText('Short code'),
      ).not.toBeInTheDocument()
      await userEvent.clear(within(edit).getByLabelText('Authorized group ID'))
      await userEvent.click(within(edit).getByRole('button', { name: 'Save' }))
      await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
      expect(request).toHaveBeenLastCalledWith({
        query: { nbs_id: 1 },
        path: { id },
        body: {
          name: 'Renamed',
          parent_id: parentId,
          authorized_group_id: null,
        },
        throwOnError: true,
      })
      expect(screen.queryByText('000123')).not.toBeInTheDocument()
      await userEvent.click(screen.getByRole('button', { name: 'Set' }))
      const authorization = await screen.findByRole('dialog', {
        name: 'Authorized group ID',
      })
      await userEvent.type(
        within(authorization).getByLabelText('Authorized group ID'),
        '000456',
      )
      await userEvent.click(
        within(authorization).getByRole('button', { name: 'Save' }),
      )
      await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
      expect(screen.getByText('000456')).toBeInTheDocument()
      expect(request).toHaveBeenLastCalledWith({
        query: { nbs_id: 1 },
        path: { id },
        body: {
          name: 'Renamed',
          parent_id: parentId,
          authorized_group_id: '000456',
        },
        throwOnError: true,
      })
    }
  },
)

it.each([
  { name: 'Institute', id: 10, kind: 'organization-unit', parent: site.name },
  {
    name: 'Nested research',
    id: 100,
    kind: 'research-unit',
    parent: 'Department',
  },
])(
  'confirms deletion of $name and selects its surviving parent',
  async ({ name, id, kind, parent }) => {
    renderApp()
    await screen.findByRole('link', { name })
    await choose(name)
    await userEvent.click(screen.getByRole('button', { name: 'Delete' }))
    let dialog = await screen.findByRole('dialog', { name: `Delete ${name}?` })
    expect(dialog).toHaveTextContent('provider links')
    await userEvent.click(
      within(dialog).getByRole('button', { name: 'Cancel' }),
    )
    const request =
      kind === 'organization-unit'
        ? deleteOrganizationUnit
        : deleteResearchUnitResearchUnitIdDelete
    expect(request).not.toHaveBeenCalled()
    await userEvent.click(screen.getByRole('button', { name: 'Delete' }))
    dialog = await screen.findByRole('dialog', { name: `Delete ${name}?` })
    await userEvent.click(
      within(dialog).getByRole('button', { name: 'Delete' }),
    )
    await screen.findByRole('heading', { name: parent })
    expect(request).toHaveBeenCalledExactlyOnceWith({
      query: { nbs_id: 1 },
      path: { id },
      throwOnError: true,
    })
    expect(screen.queryByRole('link', { name })).not.toBeInTheDocument()
    if (kind === 'organization-unit') {
      expect(
        screen.queryByRole('link', { name: 'Nested research' }),
      ).not.toBeInTheDocument()
      expect(
        within(screen.getAllByRole('navigation')[0]!).getByRole('link', {
          name: 'Root research',
        }),
      ).toBeInTheDocument()
      expect(
        within(screen.getAllByRole('navigation')[0]!).getByRole('link', {
          name: 'Other Institute',
        }),
      ).toBeInTheDocument()
    }
  },
)

it('preserves entered values and allows retry after a server validation error', async () => {
  vi.mocked(createOrganizationUnit).mockRejectedValueOnce(
    Object.assign(new Error('Invalid'), {
      isAxiosError: true,
      response: { status: 422, data: { detail: 'Name rejected' } },
    }),
  )
  renderApp()
  const dialog = await add()
  await fill(dialog)
  await userEvent.click(within(dialog).getByRole('button', { name: 'Save' }))
  expect(await screen.findByText('Name rejected')).toBeInTheDocument()
  expect(within(dialog).queryByRole('alert')).not.toBeInTheDocument()
  expect(within(dialog).getByLabelText('Name')).toHaveValue('New unit')
  await userEvent.click(within(dialog).getByRole('button', { name: 'Save' }))
  await screen.findByRole('heading', { name: 'New unit' })
  expect(createOrganizationUnit).toHaveBeenCalledTimes(2)
})

it('redirects an expired mutation session to login', async () => {
  vi.mocked(createOrganizationUnit).mockRejectedValueOnce(
    Object.assign(new Error('Unauthorized'), {
      isAxiosError: true,
      response: { status: 401 },
    }),
  )
  const { router } = renderApp()
  const dialog = await add()
  await fill(dialog)
  await userEvent.click(within(dialog).getByRole('button', { name: 'Save' }))
  await screen.findByRole('link', { name: 'Login using CAAI' })
  expect(router.state.location.pathname).toBe('/login')
  expect(createStore.getState().editor).toBeNull()
  expect(deleteStore.getState().editor).toBeNull()
  expect(editorStore.getState().editor).toBeNull()
  expect(researchUnitCreateStore.getState().editor).toBeNull()
  expect(researchUnitUpdateStore.getState().editor).toBeNull()
  expect(researchUnitDeleteStore.getState().editor).toBeNull()
  expect(collapseStore.getState().collapsed.size).toBe(0)
})

it('ignores a completed mutation after unmount without changing the new page', async () => {
  let finish!: () => void
  const invalidate = vi.spyOn(QueryClient.prototype, 'invalidateQueries')
  vi.mocked(createOrganizationUnit).mockImplementationOnce(async (options) => {
    await new Promise<void>((resolve) => {
      finish = resolve
    })
    const unit = {
      ...options.body,
      authorized_group_id: options.body.authorized_group_id ?? null,
      parent_id: options.body.parent_id ?? null,
      id: 90,
      nbs_id: options.query.nbs_id,
    }
    organizationUnits.push(unit)

    return { data: { 'org-unit': unit } } as never
  })

  const { unmount } = renderApp()
  const oldDialog = await add()
  await fill(oldDialog, 'Old request', 'OLD')
  await userEvent.click(within(oldDialog).getByRole('button', { name: 'Save' }))
  await waitFor(() => expect(finish).toBeTypeOf('function'))
  unmount()

  const { router } = renderApp()
  await screen.findByRole('link', { name: 'Root research' })
  await choose('Root research')
  await userEvent.click(
    screen.getByRole('button', { name: 'Collapse Institute' }),
  )
  const newDialog = await add('Institute')
  await fill(newDialog, 'New draft', 'NEW')
  const before = {
    path: router.state.location.pathname,
    editor: createStore.getState(),
    collapse: collapseStore.getState(),
  }

  await act(async () => finish())
  await waitFor(() => expect(invalidate).toHaveBeenCalledTimes(1))
  await act(async () => {
    await invalidate.mock.results[0]!.value
  })

  expect(router.state.location.pathname).toBe(before.path)
  expect(createStore.getState()).toBe(before.editor)
  expect(collapseStore.getState()).toBe(before.collapse)
  expect(newDialog).toBeInTheDocument()
  expect(within(newDialog).getByLabelText('Name')).toHaveValue('New draft')
})
