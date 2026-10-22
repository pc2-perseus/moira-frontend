import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { meSecurityMeGet, type User } from '@/lib/api'
import App from '@/root'
import Login from '@/routes/login'

vi.mock('@/lib/api', () => ({ meSecurityMeGet: vi.fn() }))

const user: User = {
  name: 'Stella Siegen',
  email: 'stella@example.com',
  nbs_access: { '01': ['01'] },
}

function renderAt(path: string) {
  const router = createMemoryRouter(
    [
      {
        path: '/',
        element: <App />,
        children: [
          { index: true, element: <p>Home page</p> },
          { path: 'login', element: <Login /> },
          { path: 'private', element: <p>Protected page</p> },
        ],
      },
    ],
    { initialEntries: [path] },
  )
  render(<RouterProvider router={router} />)
  return router
}

function apiError(status: number) {
  return Object.assign(new Error('API request failed'), {
    isAxiosError: true,
    response: { status },
  })
}

beforeEach(() => {
  sessionStorage.clear()
  delete window.env
  vi.stubEnv('VITE_API_URL', 'https://api.moira.test/service/')
  vi.mocked(meSecurityMeGet).mockReset()
})

afterEach(() => {
  vi.unstubAllEnvs()
  delete window.env
})

it('redirects a guest to login and keeps the requested path for CAAI', async () => {
  vi.mocked(meSecurityMeGet).mockRejectedValue(apiError(401))
  const router = renderAt('/private?tab=details#summary')

  const link = await screen.findByRole('link', { name: 'Login using CAAI' })
  expect(router.state.location.pathname).toBe('/login')
  expect(link).toHaveAttribute(
    'href',
    'https://api.moira.test/service/security/login',
  )

  link.addEventListener('click', (event) => event.preventDefault(), {
    once: true,
  })
  fireEvent.click(link)
  expect(sessionStorage.getItem('moira:return-path')).toBe(
    '/private?tab=details#summary',
  )
})

it('restores the requested page after the backend returns to the frontend', async () => {
  sessionStorage.setItem('moira:return-path', '/private?tab=details#summary')
  vi.mocked(meSecurityMeGet).mockResolvedValue({ data: { user } } as never)
  const router = renderAt('/')

  await screen.findByText('Protected page')
  expect(router.state.location.pathname).toBe('/private')
  expect(router.state.location.search).toBe('?tab=details')
  expect(router.state.location.hash).toBe('#summary')
  expect(sessionStorage.getItem('moira:return-path')).toBeNull()
})

it('allows authenticated pages and redirects authenticated login visits home', async () => {
  vi.mocked(meSecurityMeGet).mockResolvedValue({ data: { user } } as never)
  const router = renderAt('/login')

  await screen.findByText('Home page')
  expect(router.state.location.pathname).toBe('/')
  expect(screen.queryByText('Login using CAAI')).not.toBeInTheDocument()
})

it('shows an error instead of treating an API failure as a logout', async () => {
  vi.mocked(meSecurityMeGet).mockRejectedValue(apiError(503))
  const router = renderAt('/private')

  await screen.findByText('Something went wrong')
  await waitFor(() => expect(router.state.location.pathname).toBe('/private'))
  expect(screen.queryByText('Login using CAAI')).not.toBeInTheDocument()
})

it('retries a failed session check', async () => {
  vi.mocked(meSecurityMeGet)
    .mockRejectedValueOnce(apiError(503))
    .mockResolvedValue({ data: { user } } as never)
  renderAt('/private')

  fireEvent.click(await screen.findByRole('button', { name: 'Try again' }))
  expect(await screen.findByText('Protected page')).toBeInTheDocument()
})

it('uses the injected API URL for the browser login redirect', async () => {
  window.env = { API_URL: 'https://moira.example/api/' }
  vi.mocked(meSecurityMeGet).mockRejectedValue(apiError(401))
  renderAt('/login')

  expect(
    await screen.findByRole('link', { name: 'Login using CAAI' }),
  ).toHaveAttribute('href', 'https://moira.example/api/security/login')
})
