import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import {
  fireEvent,
  act,
  render,
  screen,
  waitFor,
  within,
} from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createMemoryRouter, RouterProvider } from 'react-router'
import {
  getNbsGet,
  getBetreiberstandorteGet,
  getOrgUnitsForNbsOfUserOrgUnitGet,
  getResearchUnitsForNbsOfUserResearchUnitGet,
  meSecurityMeGet,
  type NbsRead,
  type OrgUnitRead,
  type ResearchUnitRead,
  type BetreiberStandortRead,
} from '@/lib/api'
import App from '@/root'
import Workspace from '@/routes/workspace'
import Login from '@/routes/login'

vi.mock('@/lib/api', () => ({
  meSecurityMeGet: vi.fn(),
  getNbsGet: vi.fn(),
  getBetreiberstandorteGet: vi.fn(),
  getOrgUnitsForNbsOfUserOrgUnitGet: vi.fn(),
  getResearchUnitsForNbsOfUserResearchUnitGet: vi.fn(),
}))

const site: NbsRead = {
  id: 1,
  name: 'Universität Bonn',
  short_code: 'UNI-BN',
  id_for_cid: '01',
}
const secondSite: NbsRead = {
  id: 2,
  name: 'Universität Köln',
  short_code: 'UNI-K',
  id_for_cid: '02',
}
const organizations: OrgUnitRead[] = [
  {
    id: 11,
    name: 'Institut Teilchenphysik',
    short_code: 'ITP',
    nbs_id: 1,
    parent_id: 10,
  },
  {
    id: 10,
    name: 'Fakultät Physik',
    short_code: 'PHYS',
    nbs_id: 1,
    parent_id: null,
  },
  {
    id: 12,
    name: 'Fakultät Biologie',
    short_code: 'BIO',
    nbs_id: 1,
    parent_id: null,
  },
  {
    id: 20,
    name: 'Fachbereich Chemie',
    short_code: 'CHEM',
    nbs_id: 2,
    parent_id: null,
  },
]
const research: ResearchUnitRead[] = [
  {
    id: 100,
    name: 'AG Müller',
    short_code: 'MUELLER',
    nbs_id: 1,
    parent_id: 11,
  },
  {
    id: 101,
    name: 'Fakultätsweite Forschung',
    short_code: 'FF',
    nbs_id: 1,
    parent_id: 10,
  },
  { id: 102, name: 'SFB XYZ', short_code: 'XYZ', nbs_id: 1, parent_id: 10 },
  {
    id: 200,
    name: 'AG Schmidt',
    short_code: 'SCHMIDT',
    nbs_id: 2,
    parent_id: 20,
  },
]
const providerRecords: Record<number, BetreiberStandortRead[]> = {
  1: [{ id: 1, name: 'Paderborn', short_code: 'PC2', id_for_cid: '01' }],
  2: [{ id: 2, name: 'Cologne Cluster', short_code: 'HPC', id_for_cid: '02' }],
}

function multipleNbs() {
  vi.mocked(getNbsGet).mockResolvedValue({
    data: { nbs: [site, secondSite] },
  } as never)
}

async function chooseNbs(name: string) {
  await userEvent.click(
    within(screen.getAllByRole('navigation')[0]!).getByRole('button', { name }),
  )
}

function providers() {
  return within(
    screen.getByRole('heading', { name: 'Your providers' }).closest('section')!,
  )
}

function renderAt(path = '/') {
  const router = createMemoryRouter(
    [
      {
        path: '/',
        element: <App />,
        children: [
          { index: true, element: <Workspace /> },
          { path: 'login', element: <Login /> },
        ],
      },
    ],
    { initialEntries: [path] },
  )
  const { unmount } = render(<RouterProvider router={router} />)
  return { router, unmount }
}

beforeEach(() => {
  sessionStorage.clear()
  vi.spyOn(window, 'matchMedia').mockImplementation((query: string) => ({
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
  vi.mocked(meSecurityMeGet)
    .mockReset()
    .mockResolvedValue({
      data: {
        user: {
          name: 'Max Mustermann',
          email: 'max@example.com',
          nbs_access: { '01': ['01'] },
        },
      },
    } as never)
  vi.mocked(getNbsGet)
    .mockReset()
    .mockResolvedValue({ data: { nbs: [site] } } as never)
  vi.mocked(getOrgUnitsForNbsOfUserOrgUnitGet)
    .mockReset()
    .mockImplementation(
      async (options) =>
        ({
          data: {
            'org-units': organizations.filter(
              (org) => org.nbs_id === options.query.nbs_id,
            ),
          },
        }) as never,
    )
  vi.mocked(getResearchUnitsForNbsOfUserResearchUnitGet)
    .mockReset()
    .mockImplementation(
      async (options) =>
        ({
          data: {
            'research-units': research.filter(
              (unit) => unit.nbs_id === options.query.nbs_id,
            ),
          },
        }) as never,
    )
  vi.mocked(getBetreiberstandorteGet)
    .mockReset()
    .mockImplementation(
      async (options) =>
        ({
          data: {
            betreiberstandorte: providerRecords[options.query.nbs_id] ?? [],
          },
        }) as never,
    )
})

afterEach(() => {
  vi.restoreAllMocks()
  vi.unstubAllEnvs()
})

it('builds the hierarchy from flat records and puts the current user in the sidebar footer', async () => {
  renderAt()
  await screen.findByRole('button', { name: 'AG Müller' })
  const nav = screen.getByRole('navigation')
  expect(
    await within(nav).findByRole('button', { name: 'AG Müller' }),
  ).toBeInTheDocument()
  expect(
    within(nav).getByRole('button', { name: 'SFB XYZ' }),
  ).toBeInTheDocument()
  const profile = screen.getByRole('button', {
    name: /Max Mustermann/,
  })
  expect(profile.closest('[data-sidebar="footer"]')).not.toBeNull()
  expect(within(profile).getByText('max@example.com')).toBeInTheDocument()
  expect(screen.queryByRole('banner')).not.toBeInTheDocument()
  expect(
    screen.getByRole('heading', { name: 'Universität Bonn' }),
  ).toBeInTheDocument()
})

it('selects units locally and navigates details without changing the URL', async () => {
  const { router } = renderAt('/?tab=overview#details')
  await screen.findByRole('button', { name: 'AG Müller' })
  const nav = screen.getByRole('navigation')
  fireEvent.click(await within(nav).findByRole('button', { name: 'AG Müller' }))
  expect(
    await screen.findByRole('heading', { name: 'AG Müller' }),
  ).toBeInTheDocument()
  expect(
    within(nav).getByRole('button', { name: 'AG Müller' }).parentElement,
  ).toHaveClass('bg-sidebar-accent')

  const breadcrumbs = screen.getAllByRole('navigation')[1]!
  fireEvent.click(
    within(breadcrumbs).getByRole('button', { name: 'Fakultät Physik' }),
  )
  expect(
    await screen.findByRole('heading', { name: 'Fakultät Physik' }),
  ).toBeInTheDocument()
  const subunits = screen
    .getByRole('heading', { name: 'Subunits' })
    .closest('section')!
  fireEvent.click(
    within(subunits).getByRole('button', { name: /Institut Teilchenphysik/ }),
  )
  expect(
    await screen.findByRole('heading', { name: 'Institut Teilchenphysik' }),
  ).toBeInTheDocument()

  await chooseNbs('Universität Bonn')
  expect(
    await screen.findByRole('heading', { name: 'Universität Bonn' }),
  ).toBeInTheDocument()
  expect(router.state.location.pathname).toBe('/')
  expect(router.state.location.search).toBe('?tab=overview')
  expect(router.state.location.hash).toBe('#details')
  expect(
    screen.getByRole('heading', { name: 'Your providers' }).closest('section'),
  ).toHaveTextContent('Paderborn')
})

it.each([
  { name: 'Universität Bonn', kind: 'Site', subunits: true, providers: true },
  {
    name: 'Fakultät Physik',
    kind: 'Organization',
    subunits: true,
    providers: false,
  },
  {
    name: 'AG Müller',
    kind: 'Research unit',
    subunits: false,
    providers: false,
  },
])(
  'renders $kind details with a static usage table and the appropriate sections',
  async ({ name, kind, subunits, providers }) => {
    renderAt()
    await screen.findByRole('button', { name: 'AG Müller' })
    fireEvent.click(
      within(screen.getByRole('navigation')).getByRole('button', { name }),
    )
    expect(await screen.findByRole('heading', { name })).toBeInTheDocument()
    const overview = screen.getByRole('heading', { name: 'Overview' })
      .parentElement!.parentElement!
    expect(within(overview).getByText(kind)).toBeInTheDocument()
    expect(Boolean(screen.queryByRole('heading', { name: 'Subunits' }))).toBe(
      subunits,
    )
    expect(
      Boolean(screen.queryByRole('heading', { name: 'Your providers' })),
    ).toBe(providers)

    const usage = screen
      .getByRole('heading', { name: 'Resource usage' })
      .closest('section')!
    expect(within(usage).getByText('Paderborn')).toBeInTheDocument()
    expect(within(usage).getByText('CID: 21-13-1234567')).toBeInTheDocument()
    const table = screen.getByRole('table')
    expect(
      within(table)
        .getAllByRole('columnheader')
        .map((header) => header.textContent),
    ).toEqual(['Resource', 'Allocated (%)', 'Allocated (absolute)', 'Usage'])
    expect(
      within(table).getByRole('cell', { name: 'CPU normal' }),
    ).toBeInTheDocument()
    expect(within(usage).queryByRole('textbox')).not.toBeInTheDocument()
    expect(within(usage).queryByRole('button')).not.toBeInTheDocument()
    expect(getNbsGet).toHaveBeenCalledTimes(1)
  },
)

it('ignores old selection URLs and resets local selection on remount', async () => {
  const path = '/?unit=research:100'
  const { router, unmount } = renderAt(path)
  await screen.findByRole('button', { name: 'AG Müller' })
  const nav = screen.getByRole('navigation')
  const unit = await within(nav).findByRole('button', { name: 'AG Müller' })
  expect(
    screen.getByRole('heading', { name: 'Universität Bonn' }),
  ).toBeInTheDocument()
  expect(
    screen.queryByRole('heading', { name: 'AG Müller' }),
  ).not.toBeInTheDocument()

  fireEvent.click(unit)
  expect(
    await screen.findByRole('heading', { name: 'AG Müller' }),
  ).toBeInTheDocument()
  expect(router.state.location.search).toBe('?unit=research:100')
  unmount()
  renderAt(path)
  await screen.findByRole('button', { name: 'AG Müller' })
  expect(
    screen.getByRole('heading', { name: 'Universität Bonn' }),
  ).toBeInTheDocument()
  expect(
    screen.queryByRole('heading', { name: 'AG Müller' }),
  ).not.toBeInTheDocument()
})

it('collapses branches and searches descendants while keeping their ancestors', async () => {
  renderAt()
  await screen.findByRole('button', { name: 'AG Müller' })
  const nav = screen.getByRole('navigation')
  await within(nav).findByRole('button', { name: 'AG Müller' })
  const branch = within(nav).getByRole('button', {
    name: 'Fakultät Physik',
  }).parentElement!
  fireEvent.click(within(branch).getByRole('button', { name: '' }))
  expect(
    within(nav).queryByRole('button', { name: 'AG Müller' }),
  ).not.toBeInTheDocument()

  fireEvent.change(screen.getByPlaceholderText('Filter contingents…'), {
    target: { value: 'Müller' },
  })
  expect(
    within(nav).getByRole('button', { name: 'AG Müller' }),
  ).toBeInTheDocument()
  expect(
    within(nav).getByRole('button', { name: 'Institut Teilchenphysik' }),
  ).toBeInTheDocument()
  expect(
    within(nav).getByRole('button', { name: 'Universität Bonn' }),
  ).toBeInTheDocument()
  expect(
    within(nav).queryByRole('button', { name: 'Fakultät Biologie' }),
  ).not.toBeInTheDocument()

  fireEvent.change(screen.getByPlaceholderText('Filter contingents…'), {
    target: { value: '' },
  })
  expect(
    within(nav).getByRole('button', { name: 'Fakultät Biologie' }),
  ).toBeInTheDocument()
  expect(
    within(nav).queryByRole('button', { name: 'AG Müller' }),
  ).not.toBeInTheDocument()

  fireEvent.change(screen.getByPlaceholderText('Filter contingents…'), {
    target: { value: 'unknown' },
  })
  expect(within(nav).getByText('No matching contingents.')).toBeInTheDocument()
})

it('filters by short code without clearing the selected details', async () => {
  renderAt()
  await screen.findByRole('button', { name: 'AG Müller' })
  const nav = screen.getByRole('navigation')
  fireEvent.click(
    await within(nav).findByRole('button', { name: 'Fakultät Biologie' }),
  )
  await screen.findByRole('heading', { name: 'Fakultät Biologie' })

  fireEvent.change(screen.getByPlaceholderText('Filter contingents…'), {
    target: { value: '  mueller  ' },
  })
  expect(
    within(nav).getByRole('button', { name: 'AG Müller' }),
  ).toBeInTheDocument()
  expect(
    within(nav).queryByRole('button', { name: 'Fakultät Biologie' }),
  ).not.toBeInTheDocument()
  expect(
    screen.getByRole('heading', { name: 'Fakultät Biologie' }),
  ).toBeInTheDocument()
})

it('opens the account menu with a credential logout navigation', async () => {
  renderAt()
  await userEvent.click(
    await screen.findByRole('button', { name: /Max Mustermann/ }),
  )
  expect(
    await screen.findByRole('menuitem', { name: 'Log out' }),
  ).toHaveAttribute('href', 'https://api.moira.test/security/logout')
})

it('shows an empty site without inserting example units', async () => {
  vi.mocked(getOrgUnitsForNbsOfUserOrgUnitGet).mockResolvedValue({
    data: { 'org-units': [] },
  } as never)
  vi.mocked(getResearchUnitsForNbsOfUserResearchUnitGet).mockResolvedValue({
    data: { 'research-units': [] },
  } as never)
  renderAt()
  await screen.findByRole('heading', { name: 'Universität Bonn' })
  expect(
    await screen.findByText('No subunits have been added yet.'),
  ).toBeInTheDocument()
  expect(
    screen.queryByRole('button', { name: 'AG Müller' }),
  ).not.toBeInTheDocument()
})

it('keeps the account available and retries workspace loading failures', async () => {
  vi.mocked(getNbsGet)
    .mockRejectedValueOnce(new Error('Unavailable'))
    .mockResolvedValue({ data: { nbs: [site] } } as never)
  renderAt()
  expect(
    await within(await screen.findByRole('navigation')).findByText(
      'Unable to load NBS.',
    ),
  ).toBeInTheDocument()
  expect(
    screen.getByRole('navigation').querySelector('[data-slot="skeleton"]'),
  ).not.toBeInTheDocument()
  expect(
    screen.getByRole('button', { name: /Max Mustermann/ }),
  ).toBeInTheDocument()
  fireEvent.click(
    within(screen.getByRole('navigation')).getByRole('button', {
      name: 'Try again',
    }),
  )
  expect(
    await screen.findByRole('button', { name: 'AG Müller' }),
  ).toBeInTheDocument()
})

it('returns an expired session to login without a redirect loop', async () => {
  vi.mocked(getNbsGet).mockRejectedValue(
    Object.assign(new Error('Unauthorized'), {
      isAxiosError: true,
      response: { status: 401 },
    }),
  )
  const { router } = renderAt()
  expect(
    await screen.findByRole('link', { name: 'Login using CAAI' }),
  ).toBeInTheDocument()
  await waitFor(() => expect(router.state.location.pathname).toBe('/login'))
  expect(router.state.location.state).toEqual({ from: '/' })
})

it('opens the mobile drawer and closes it after choosing a unit', async () => {
  vi.spyOn(window, 'matchMedia').mockImplementation((query: string) => ({
    matches: query.includes('max-width'),
    media: query,
    onchange: null,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    addListener: vi.fn(),
    removeListener: vi.fn(),
    dispatchEvent: vi.fn(),
  }))
  renderAt()
  await screen.findByRole('heading', { name: 'Universität Bonn' })
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  await userEvent.click(screen.getByRole('button', { name: 'Toggle Sidebar' }))
  const drawer = await screen.findByRole('dialog')
  await userEvent.click(
    await within(drawer).findByRole('button', { name: 'AG Müller' }),
  )
  await waitFor(() =>
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument(),
  )
  expect(screen.getByRole('heading', { name: 'AG Müller' })).toBeInTheDocument()
})

it('shows a selectable site root instead of a dropdown and returns to its overview', async () => {
  renderAt()
  await screen.findByRole('button', { name: 'AG Müller' })
  const nav = screen.getByRole('navigation')
  const root = within(nav).getByRole('button', { name: site.name })
  expect(root.parentElement).toHaveClass('bg-sidebar-accent')
  expect(screen.getByText('Workspace')).toBeInTheDocument()
  expect(screen.queryByText('Switch NBS')).not.toBeInTheDocument()
  await userEvent.click(within(nav).getByRole('button', { name: 'AG Müller' }))
  await screen.findByRole('heading', { name: 'AG Müller' })
  expect(root.parentElement).not.toHaveClass('bg-sidebar-accent')
  await chooseNbs(site.name)
  expect(screen.getByRole('heading', { name: site.name })).toBeInTheDocument()
  expect(root.parentElement).toHaveClass('bg-sidebar-accent')
})

it('loads all site trees, preserves filtering and expansion when selecting sites, and isolates providers', async () => {
  multipleNbs()
  const { router } = renderAt('/?tab=overview#details')
  await screen.findByRole('button', { name: 'AG Müller' })
  await screen.findByRole('button', { name: 'AG Schmidt' })
  const nav = screen.getByRole('navigation')
  expect(
    within(nav)
      .getAllByRole('button')
      .filter((button) =>
        [site.name, secondSite.name].includes(button.textContent ?? ''),
      )
      .map((button) => button.textContent),
  ).toEqual([site.name, secondSite.name])
  fireEvent.click(within(nav).getByRole('button', { name: 'AG Müller' }))
  const branch = within(nav).getByRole('button', {
    name: 'Fakultät Physik',
  }).parentElement!
  fireEvent.click(within(branch).getByRole('button', { name: '' }))
  fireEvent.change(screen.getByPlaceholderText('Filter contingents…'), {
    target: { value: 'UNI' },
  })

  await chooseNbs(secondSite.name)
  await screen.findByRole('heading', { name: secondSite.name })
  expect(screen.getByPlaceholderText('Filter contingents…')).toHaveValue('UNI')
  expect(screen.getByRole('button', { name: 'AG Schmidt' })).toBeInTheDocument()
  expect(
    await screen.findByRole('button', { name: 'AG Müller' }),
  ).toBeInTheDocument()
  expect(await providers().findByText('Cologne Cluster')).toBeInTheDocument()
  expect(providers().queryByText('Paderborn')).not.toBeInTheDocument()
  expect(router.state.location.search).toBe('?tab=overview')
  expect(router.state.location.hash).toBe('#details')

  await chooseNbs(site.name)
  await screen.findByRole('heading', { name: site.name })
  expect(screen.getByPlaceholderText('Filter contingents…')).toHaveValue('UNI')
  fireEvent.change(screen.getByPlaceholderText('Filter contingents…'), {
    target: { value: '' },
  })
  expect(
    screen.queryByRole('button', { name: 'AG Müller' }),
  ).not.toBeInTheDocument()
  expect(
    screen.queryByRole('button', { name: 'AG Schmidt' }),
  ).toBeInTheDocument()
  expect(await providers().findByText('Paderborn')).toBeInTheDocument()
  expect(providers().queryByText('Cologne Cluster')).not.toBeInTheDocument()
  expect(getNbsGet).toHaveBeenCalledTimes(1)
})

it('sorts siblings locally and distinguishes overlapping site, organization, and research IDs', async () => {
  const first = {
    id: 7,
    name: 'Z Organization',
    short_code: 'Z',
    nbs_id: 7,
    parent_id: null,
  }
  const second = { ...first, id: 8, name: 'A Organization', short_code: 'A' }
  const leaf = {
    id: 7,
    name: 'Research with same ID',
    short_code: 'R',
    nbs_id: 7,
    parent_id: 7,
  }
  vi.mocked(getNbsGet).mockResolvedValue({
    data: {
      nbs: [
        {
          ...site,
          id: 7,
        },
      ],
    },
  } as never)
  vi.mocked(getOrgUnitsForNbsOfUserOrgUnitGet).mockResolvedValue({
    data: { 'org-units': [first, second] },
  } as never)
  vi.mocked(getResearchUnitsForNbsOfUserResearchUnitGet).mockResolvedValue({
    data: { 'research-units': [leaf] },
  } as never)
  renderAt()
  await screen.findByRole('button', { name: leaf.name })
  const nav = screen.getByRole('navigation')
  const labels = within(nav)
    .getAllByRole('button')
    .map((button) => button.textContent)
    .filter(Boolean)
  expect(labels).toEqual([site.name, second.name, first.name, leaf.name])
  fireEvent.click(within(nav).getByRole('button', { name: first.name }))
  expect(
    await screen.findByRole('heading', { name: first.name }),
  ).toBeInTheDocument()
  expect(screen.getByRole('heading', { name: 'Subunits' })).toBeInTheDocument()
  fireEvent.click(within(nav).getByRole('button', { name: leaf.name }))
  expect(
    await screen.findByRole('heading', { name: leaf.name }),
  ).toBeInTheDocument()
  expect(
    screen.queryByRole('heading', { name: 'Subunits' }),
  ).not.toBeInTheDocument()
  expect(screen.getAllByRole('navigation')[1]).toHaveTextContent(site.name)
  expect(
    within(nav).getByRole('button', { name: leaf.name }).parentElement,
  ).toHaveClass('bg-sidebar-accent')
  expect(
    within(nav).getByRole('button', { name: first.name }).parentElement,
  ).not.toHaveClass('bg-sidebar-accent')
  fireEvent.click(within(nav).getByRole('button', { name: site.name }))
  expect(
    await screen.findByRole('heading', { name: site.name }),
  ).toBeInTheDocument()
  expect(
    screen.getByRole('heading', { name: 'Your providers' }),
  ).toBeInTheDocument()
  expect(
    within(nav).getByRole('button', { name: site.name }).parentElement,
  ).toHaveClass('bg-sidebar-accent')
  expect(
    within(nav).getByRole('button', { name: leaf.name }).parentElement,
  ).not.toHaveClass('bg-sidebar-accent')
})

it('filters every site hierarchy and shows all descendants when a site matches', async () => {
  multipleNbs()
  renderAt()
  await screen.findByRole('button', { name: 'AG Müller' })
  await screen.findByRole('button', { name: 'AG Schmidt' })
  const nav = screen.getByRole('navigation')
  const filter = screen.getByPlaceholderText('Filter contingents…')
  const root = within(nav).getByRole('button', {
    name: secondSite.name,
  }).parentElement!
  fireEvent.click(within(root).getByRole('button', { name: '' }))
  expect(
    within(nav).queryByRole('button', { name: 'AG Schmidt' }),
  ).not.toBeInTheDocument()

  fireEvent.change(filter, { target: { value: 'schmidt' } })
  expect(
    within(nav).getByRole('button', { name: 'AG Schmidt' }),
  ).toBeInTheDocument()
  expect(
    within(nav).getByRole('button', { name: 'Fachbereich Chemie' }),
  ).toBeInTheDocument()
  expect(
    within(nav).getByRole('button', { name: secondSite.name }),
  ).toBeInTheDocument()
  expect(
    within(nav).queryByRole('button', { name: site.name }),
  ).not.toBeInTheDocument()
  expect(screen.getByRole('heading', { name: site.name })).toBeInTheDocument()

  fireEvent.change(filter, { target: { value: 'UNI-BN' } })
  expect(
    within(nav).getByRole('button', { name: 'AG Müller' }),
  ).toBeInTheDocument()
  expect(
    within(nav).getByRole('button', { name: 'Fakultät Biologie' }),
  ).toBeInTheDocument()
  expect(
    within(nav).getByRole('button', { name: 'SFB XYZ' }),
  ).toBeInTheDocument()
  expect(
    within(nav).queryByRole('button', { name: secondSite.name }),
  ).not.toBeInTheDocument()
})

it('keeps the overview and tree usable with an empty provider list', async () => {
  vi.mocked(getBetreiberstandorteGet).mockResolvedValue({
    data: { betreiberstandorte: [] },
  } as never)
  renderAt()
  await screen.findByText('No providers are available for your account.')
  expect(screen.getByRole('heading', { name: site.name })).toBeInTheDocument()
  expect(
    await screen.findByRole('button', { name: 'AG Müller' }),
  ).toBeInTheDocument()
  expect(providers().queryByText('Paderborn')).not.toBeInTheDocument()
  expect(screen.queryByText('Loading providers…')).not.toBeInTheDocument()
  expect(getNbsGet).toHaveBeenCalledTimes(1)
})

it('does not request resource data before NBS loading completes or interrupt the profile menu', async () => {
  let finish!: (response: never) => void
  vi.mocked(getNbsGet).mockReturnValue(
    new Promise<never>((resolve) => {
      finish = resolve
    }),
  )
  renderAt()
  const nav = await screen.findByRole('navigation')
  expect(nav.querySelector('[data-slot="skeleton"]')).toBeInTheDocument()
  expect(getOrgUnitsForNbsOfUserOrgUnitGet).not.toHaveBeenCalled()
  expect(getResearchUnitsForNbsOfUserResearchUnitGet).not.toHaveBeenCalled()
  await userEvent.click(screen.getByRole('button', { name: /Max Mustermann/ }))
  await screen.findByRole('menuitem', { name: 'Log out' })
  await act(async () => finish({ data: { nbs: [site] } } as never))
  expect(getNbsGet).toHaveBeenCalledWith({ throwOnError: true })
  await screen.findByRole('button', { name: 'AG Müller' })
  expect(nav.querySelector('[data-slot="skeleton"]')).not.toBeInTheDocument()
  expect(screen.getByRole('menuitem', { name: 'Log out' })).toBeInTheDocument()
})

it('retries loading the NBS list and keeps the account available', async () => {
  vi.mocked(getNbsGet)
    .mockRejectedValueOnce(new Error('Unavailable'))
    .mockResolvedValue({ data: { nbs: [site] } } as never)
  renderAt()
  await screen.findByText('Unable to load NBS.')
  expect(
    screen.getByRole('navigation').querySelector('[data-slot="skeleton"]'),
  ).not.toBeInTheDocument()
  expect(
    screen.getByRole('button', { name: /Max Mustermann/ }),
  ).toBeInTheDocument()
  expect(getOrgUnitsForNbsOfUserOrgUnitGet).not.toHaveBeenCalled()
  fireEvent.click(screen.getByRole('button', { name: 'Try again' }))
  expect(
    await screen.findByRole('heading', { name: site.name }),
  ).toBeInTheDocument()
})

it('shows no NBS access without requesting unscoped resource data', async () => {
  vi.mocked(getNbsGet).mockResolvedValue({
    data: { nbs: [] },
  } as never)
  renderAt()
  await screen.findByRole('heading', { name: 'You have no NBS access' })
  expect(
    screen.getByRole('button', { name: /Max Mustermann/ }),
  ).toBeInTheDocument()
  expect(getOrgUnitsForNbsOfUserOrgUnitGet).not.toHaveBeenCalled()
  expect(getResearchUnitsForNbsOfUserResearchUnitGet).not.toHaveBeenCalled()
})

it('keeps the mobile drawer open for expansion and closes it when selecting a site or unit', async () => {
  multipleNbs()
  vi.spyOn(window, 'matchMedia').mockImplementation((query: string) => ({
    matches: query.includes('max-width'),
    media: query,
    onchange: null,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    addListener: vi.fn(),
    removeListener: vi.fn(),
    dispatchEvent: vi.fn(),
  }))
  renderAt()
  await screen.findByRole('heading', { name: site.name })
  await userEvent.click(screen.getByRole('button', { name: 'Toggle Sidebar' }))
  let drawer = await screen.findByRole('dialog')
  const branch = (
    await within(drawer).findByRole('button', { name: secondSite.name })
  ).parentElement!
  await within(drawer).findByRole('button', { name: 'AG Schmidt' })
  await userEvent.click(within(branch).getByRole('button', { name: '' }))
  expect(screen.getByRole('dialog')).toBeInTheDocument()
  expect(
    within(drawer).queryByRole('button', { name: 'AG Schmidt' }),
  ).not.toBeInTheDocument()
  await userEvent.click(within(branch).getByRole('button', { name: '' }))
  await userEvent.click(
    within(drawer).getByRole('button', { name: secondSite.name }),
  )
  await waitFor(() =>
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument(),
  )
  expect(
    screen.getByRole('heading', { name: secondSite.name }),
  ).toBeInTheDocument()
  await userEvent.click(screen.getByRole('button', { name: 'Toggle Sidebar' }))
  drawer = await screen.findByRole('dialog')
  await userEvent.click(
    await within(drawer).findByRole('button', { name: 'AG Schmidt' }),
  )
  await waitFor(() =>
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument(),
  )
  expect(
    screen.getByRole('heading', { name: 'AG Schmidt' }),
  ).toBeInTheDocument()
})
