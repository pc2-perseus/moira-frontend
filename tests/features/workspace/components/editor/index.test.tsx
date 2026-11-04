import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import {
  act,
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { QueryClient } from '@tanstack/react-query'
import { createMemoryRouter, RouterProvider } from 'react-router'
import {
  createOrgunitOrgUnitPost,
  createResearchUnitResearchUnitPost,
  deleteOrgUnitOrgUnitIdDelete,
  deleteResearchUnitResearchUnitIdDelete,
  getNbsGet,
  getBetreiberstandorteGet,
  getOrgUnitsForNbsOfUserOrgUnitGet,
  getResearchUnitsForNbsOfUserResearchUnitGet,
  meSecurityMeGet,
  setAuthorisedProjectIdNbsIdAuthorisedProjectIdPut,
  updateOrgUnitOrgUnitIdPut,
  updateResearchUnitResearchUnitIdPut,
} from '@/lib/api'
import type { OrgUnitRead, ResearchUnitRead } from '@/lib/api'
import App from '@/root'
import Workspace from '@/routes/workspace'
import Login from '@/routes/login'
import { store as selectStore } from '@/features/workspace/store/select'
import { store as editorStore } from '@/features/workspace/store/editor'
import { store as filterStore } from '@/features/workspace/store/filter'
import { store as collapseStore } from '@/features/workspace/store/collapse'

vi.mock('@/lib/api', () => ({
  meSecurityMeGet: vi.fn(),
  getNbsGet: vi.fn(),
  getBetreiberstandorteGet: vi.fn(),
  getOrgUnitsForNbsOfUserOrgUnitGet: vi.fn(),
  getResearchUnitsForNbsOfUserResearchUnitGet: vi.fn(),
  createOrgunitOrgUnitPost: vi.fn(),
  createResearchUnitResearchUnitPost: vi.fn(),
  updateOrgUnitOrgUnitIdPut: vi.fn(),
  updateResearchUnitResearchUnitIdPut: vi.fn(),
  deleteOrgUnitOrgUnitIdDelete: vi.fn(),
  deleteResearchUnitResearchUnitIdDelete: vi.fn(),
  setAuthorisedProjectIdNbsIdAuthorisedProjectIdPut: vi.fn(),
}))

let site = {
  id: 1,
  name: 'Main site',
  short_code: 'MAIN',
  id_for_cid: '01',
  authorised_project_id: null as string | null,
}
const otherSite = {
  id: 2,
  name: 'Other site',
  short_code: 'OTHER',
  id_for_cid: '02',
  authorised_project_id: null,
}
let organizations: OrgUnitRead[]
let research: ResearchUnitRead[]

function renderWorkspace() {
  const router = createMemoryRouter([
    {
      path: '/',
      element: <App />,
      children: [
        { index: true, element: <Workspace /> },
        { path: 'login', element: <Login /> },
      ],
    },
  ])
  const { unmount } = render(<RouterProvider router={router} />)

  return { router, unmount }
}

async function choose(name: string) {
  const nav = screen.getAllByRole('navigation')[0]!
  await userEvent.click(within(nav).getByRole('button', { name }))
  await screen.findByRole('heading', { name })
}

async function add(parent = site.name) {
  await userEvent.click(
    await screen.findByRole('button', { name: `Add unit to ${parent}` }),
  )

  return screen.findByRole('dialog', { name: 'Create unit' })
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
  site = { ...site, authorised_project_id: null }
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
  organizations = [
    {
      id: 10,
      name: 'Institute',
      short_code: 'INST',
      authorised_project_id: null,
      nbs_id: 1,
      parent_id: null,
    },
    {
      id: 11,
      name: 'Department',
      short_code: 'DEP',
      authorised_project_id: '123456',
      nbs_id: 1,
      parent_id: 10,
    },
    {
      id: 20,
      name: 'Other Institute',
      short_code: 'OI',
      authorised_project_id: null,
      nbs_id: 2,
      parent_id: null,
    },
  ]
  research = [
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
  vi.mocked(getNbsGet).mockImplementation(
    async () => ({ data: { nbs: [site, otherSite] } }) as never,
  )
  vi.mocked(getBetreiberstandorteGet).mockResolvedValue({
    data: { betreiberstandorte: [] },
  } as never)
  vi.mocked(getOrgUnitsForNbsOfUserOrgUnitGet).mockImplementation(
    async (options) =>
      ({
        data: {
          'org-units': organizations.filter(
            (unit) => unit.nbs_id === options.query.nbs_id,
          ),
        },
      }) as never,
  )
  vi.mocked(getResearchUnitsForNbsOfUserResearchUnitGet).mockImplementation(
    async (options) =>
      ({
        data: {
          'research-units': research.filter(
            (unit) => unit.nbs_id === options.query.nbs_id,
          ),
        },
      }) as never,
  )
  vi.mocked(createOrgunitOrgUnitPost).mockImplementation(async (options) => {
    const unit = {
      ...options.body,
      authorised_project_id: options.body.authorised_project_id ?? null,
      parent_id: options.body.parent_id ?? null,
      id: 90,
      nbs_id: options.query.nbs_id,
    }
    organizations.push(unit)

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
      research.push(unit)

      return { data: { 'research-unit': unit } } as never
    },
  )
  vi.mocked(updateOrgUnitOrgUnitIdPut).mockImplementation(async (options) => {
    const unit = {
      ...organizations.find((unit) => unit.id === options.path.id)!,
      ...options.body,
    }
    organizations = organizations.map((entry) =>
      entry.id === unit.id ? unit : entry,
    )

    return { data: { 'org-unit': unit } } as never
  })
  vi.mocked(
    setAuthorisedProjectIdNbsIdAuthorisedProjectIdPut,
  ).mockImplementation(async (options) => {
    site = { ...site, ...options.body }

    return { data: { nbs: site } } as never
  })
  vi.mocked(updateResearchUnitResearchUnitIdPut).mockImplementation(
    async (options) => {
      const unit = {
        ...research.find((unit) => unit.id === options.path.id)!,
        ...options.body,
      }
      research = research.map((entry) => (entry.id === unit.id ? unit : entry))

      return { data: { 'research-unit': unit } } as never
    },
  )
  vi.mocked(deleteOrgUnitOrgUnitIdDelete).mockImplementation(
    async (options) => {
      const removed = options.path.id === 10 ? [10, 11] : [options.path.id]
      organizations = organizations.filter((unit) => !removed.includes(unit.id))
      research = research.filter(
        (unit) => unit.parent_id === null || !removed.includes(unit.parent_id),
      )

      return { data: undefined } as never
    },
  )
  vi.mocked(deleteResearchUnitResearchUnitIdDelete).mockImplementation(
    async (options) => {
      research = research.filter((unit) => unit.id !== options.path.id)

      return { data: undefined } as never
    },
  )
})

afterEach(() => {
  vi.restoreAllMocks()
  vi.unstubAllEnvs()
})

it.each([
  { parent: 'Department', parentId: 11, kind: 'Org unit' },
  { parent: otherSite.name, parentId: null, kind: 'Research unit' },
])(
  'creates a $kind under $parent, reveals it, and selects the refreshed record',
  async ({ parent, parentId, kind }) => {
    const { router } = renderWorkspace()
    await screen.findByRole('button', { name: 'Nested research' })
    if (parent === 'Department') {
      await userEvent.click(
        screen.getByRole('button', { name: 'Collapse Institute' }),
      )
    }
    fireEvent.change(screen.getByPlaceholderText('Filter contingents…'), {
      target: { value: parent },
    })
    const dialog = await add(parent)
    expect(within(dialog).getByText(`Parent: ${parent}`)).toBeInTheDocument()
    expect(
      within(dialog).getByRole('button', { name: 'Create' }),
    ).toBeDisabled()
    await userEvent.click(within(dialog).getByText(kind))
    await fill(dialog, '  New unit  ', '  NEW  ')
    const authorisationId = within(dialog).queryByLabelText(
      'Authorised project ID',
    )
    if (kind === 'Org unit') {
      await userEvent.type(authorisationId!, '654321')
    } else {
      expect(authorisationId).not.toBeInTheDocument()
    }
    await userEvent.click(
      within(dialog).getByRole('button', { name: 'Create' }),
    )
    expect(
      await screen.findByRole('heading', { name: 'New unit' }),
    ).toBeInTheDocument()
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(screen.getByPlaceholderText('Filter contingents…')).toHaveValue('')
    expect(
      within(screen.getAllByRole('navigation')[0]!).getByRole('button', {
        name: 'New unit',
      }),
    ).toBeInTheDocument()
    const request =
      kind === 'Org unit'
        ? createOrgunitOrgUnitPost
        : createResearchUnitResearchUnitPost
    expect(request).toHaveBeenCalledExactlyOnceWith({
      query: { nbs_id: parent === otherSite.name ? 2 : 1 },
      body:
        kind === 'Org unit'
          ? {
              name: 'New unit',
              short_code: 'NEW',
              authorised_project_id: '654321',
              parent_id: parentId,
            }
          : { name: 'New unit', short_code: 'NEW', parent_id: parentId },
      throwOnError: true,
    })
    if (kind === 'Research unit') {
      expect(
        screen.queryByRole('button', { name: 'Add unit to New unit' }),
      ).not.toBeInTheDocument()
    }
    expect(router.state.location.pathname).toBe('/')
  },
)

it.each([
  {
    name: 'Department',
    id: 11,
    kind: 'org',
    parentId: 10,
    authorisationId: '123456',
  },
  { name: 'Root research', id: 1, kind: 'research', parentId: null },
])(
  'edits $name without changing its type or parent',
  async ({ name, id, kind, parentId, authorisationId }) => {
    renderWorkspace()
    await screen.findByRole('button', { name })
    await choose(name)
    if (kind === 'org') {
      expect(screen.getByText('Authorised project ID')).toBeInTheDocument()
      expect(screen.getByText(authorisationId!)).toBeInTheDocument()
    } else {
      expect(
        screen.queryByText('Authorised project ID'),
      ).not.toBeInTheDocument()
    }
    await userEvent.click(screen.getByRole('button', { name: 'Edit' }))
    const dialog = await screen.findByRole('dialog', { name: 'Edit unit' })
    expect(within(dialog).getByLabelText('Name')).toHaveValue(name)
    expect(within(dialog).queryByRole('radio')).not.toBeInTheDocument()
    if (kind === 'org') {
      expect(
        within(dialog).getByLabelText('Authorised project ID'),
      ).toHaveValue(authorisationId)
    } else {
      expect(
        within(dialog).queryByLabelText('Authorised project ID'),
      ).not.toBeInTheDocument()
    }
    await fill(dialog, 'Renamed', 'REN')
    await userEvent.click(within(dialog).getByRole('button', { name: 'Save' }))
    await screen.findByRole('heading', { name: 'Renamed' })
    const request =
      kind === 'org'
        ? updateOrgUnitOrgUnitIdPut
        : updateResearchUnitResearchUnitIdPut
    expect(request).toHaveBeenCalledExactlyOnceWith({
      query: { nbs_id: 1 },
      path: { id },
      body:
        kind === 'org'
          ? {
              name: 'Renamed',
              short_code: 'REN',
              authorised_project_id: authorisationId,
              parent_id: parentId,
            }
          : { name: 'Renamed', short_code: 'REN', parent_id: parentId },
      throwOnError: true,
    })
  },
)

it('sets only the authorised project ID of a site', async () => {
  renderWorkspace()
  await screen.findByRole('button', { name: 'Root research' })
  await choose(site.name)
  expect(
    screen.queryByRole('button', { name: 'Delete' }),
  ).not.toBeInTheDocument()
  await userEvent.click(screen.getByRole('button', { name: 'Set' }))
  const dialog = await screen.findByRole('dialog', {
    name: 'Authorised project ID',
  })
  await userEvent.type(
    within(dialog).getByLabelText('Authorised project ID'),
    '123456',
  )
  await userEvent.click(within(dialog).getByRole('button', { name: 'Save' }))
  await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
  expect(
    setAuthorisedProjectIdNbsIdAuthorisedProjectIdPut,
  ).toHaveBeenCalledExactlyOnceWith({
    path: { id: 1 },
    body: { authorised_project_id: '123456' },
    throwOnError: true,
  })
  expect(await screen.findByText('123456')).toBeInTheDocument()
})

it.each([
  { name: 'Institute', id: 10, kind: 'org', parent: site.name },
  { name: 'Nested research', id: 100, kind: 'research', parent: 'Department' },
])(
  'confirms deletion of $name and selects its surviving parent',
  async ({ name, id, kind, parent }) => {
    renderWorkspace()
    await screen.findByRole('button', { name })
    await choose(name)
    await userEvent.click(screen.getByRole('button', { name: 'Delete' }))
    let dialog = await screen.findByRole('dialog', { name: `Delete ${name}?` })
    expect(dialog).toHaveTextContent('provider links')
    await userEvent.click(
      within(dialog).getByRole('button', { name: 'Cancel' }),
    )
    const request =
      kind === 'org'
        ? deleteOrgUnitOrgUnitIdDelete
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
    expect(screen.queryByRole('button', { name })).not.toBeInTheDocument()
    if (kind === 'org') {
      expect(
        screen.queryByRole('button', { name: 'Nested research' }),
      ).not.toBeInTheDocument()
      expect(
        screen.getByRole('button', { name: 'Root research' }),
      ).toBeInTheDocument()
      expect(
        screen.getByRole('button', { name: 'Other Institute' }),
      ).toBeInTheDocument()
    }
  },
)

it('preserves entered values and allows retry after a server validation error', async () => {
  vi.mocked(createOrgunitOrgUnitPost).mockRejectedValueOnce(
    Object.assign(new Error('Invalid'), {
      isAxiosError: true,
      response: { status: 422, data: { detail: 'Name rejected' } },
    }),
  )
  renderWorkspace()
  const dialog = await add()
  await fill(dialog)
  await userEvent.click(within(dialog).getByRole('button', { name: 'Create' }))
  expect(await within(dialog).findByRole('alert')).toHaveTextContent(
    'Name rejected',
  )
  expect(within(dialog).getByLabelText('Name')).toHaveValue('New unit')
  await userEvent.click(within(dialog).getByRole('button', { name: 'Create' }))
  await screen.findByRole('heading', { name: 'New unit' })
  expect(createOrgunitOrgUnitPost).toHaveBeenCalledTimes(2)
})

it('redirects an expired mutation session to login', async () => {
  vi.mocked(createOrgunitOrgUnitPost).mockRejectedValueOnce(
    Object.assign(new Error('Unauthorized'), {
      isAxiosError: true,
      response: { status: 401 },
    }),
  )
  const { router } = renderWorkspace()
  const dialog = await add()
  await fill(dialog)
  await userEvent.click(within(dialog).getByRole('button', { name: 'Create' }))
  await screen.findByRole('link', { name: 'Login using CAAI' })
  expect(router.state.location.pathname).toBe('/login')
  expect(selectStore.getState().selection).toBeNull()
  expect(editorStore.getState().editor).toBeNull()
  expect(filterStore.getState().filter).toBe('')
  expect(collapseStore.getState().collapsed.size).toBe(0)
})

it('ignores a completed mutation after unmount without changing the new workspace', async () => {
  let finish!: () => void
  const invalidate = vi.spyOn(QueryClient.prototype, 'invalidateQueries')
  vi.mocked(createOrgunitOrgUnitPost).mockImplementationOnce(
    async (options) => {
      await new Promise<void>((resolve) => {
        finish = resolve
      })
      const unit = {
        ...options.body,
        authorised_project_id: options.body.authorised_project_id ?? null,
        parent_id: options.body.parent_id ?? null,
        id: 90,
        nbs_id: options.query.nbs_id,
      }
      organizations.push(unit)

      return { data: { 'org-unit': unit } } as never
    },
  )

  const { unmount } = renderWorkspace()
  const oldDialog = await add()
  await fill(oldDialog, 'Old request', 'OLD')
  await userEvent.click(
    within(oldDialog).getByRole('button', { name: 'Create' }),
  )
  await waitFor(() => expect(finish).toBeTypeOf('function'))
  unmount()

  renderWorkspace()
  await screen.findByRole('button', { name: 'Root research' })
  await choose('Root research')
  await userEvent.click(
    screen.getByRole('button', { name: 'Collapse Institute' }),
  )
  fireEvent.change(screen.getByPlaceholderText('Filter contingents…'), {
    target: { value: 'Department' },
  })
  const newDialog = await add('Institute')
  await fill(newDialog, 'New draft', 'NEW')
  const before = {
    select: selectStore.getState(),
    editor: editorStore.getState(),
    filter: filterStore.getState(),
    collapse: collapseStore.getState(),
  }

  await act(async () => finish())
  await waitFor(() => expect(invalidate).toHaveBeenCalledTimes(1))
  await act(async () => {
    await invalidate.mock.results[0]!.value
  })

  expect(selectStore.getState()).toBe(before.select)
  expect(editorStore.getState()).toBe(before.editor)
  expect(filterStore.getState()).toBe(before.filter)
  expect(collapseStore.getState()).toBe(before.collapse)
  expect(newDialog).toBeInTheDocument()
  expect(within(newDialog).getByLabelText('Name')).toHaveValue('New draft')
})
