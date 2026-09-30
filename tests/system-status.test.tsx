import { QueryClientProvider } from '@tanstack/react-query'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { getSystemStatus } from '@/features/system-status/api'
import { SystemStatusCard } from '@/features/system-status/system-status-card'
import { createQueryClient } from '@/lib/query-client'

vi.mock('@/features/system-status/api', async (importOriginal) => {
  const actual =
    await importOriginal<typeof import('@/features/system-status/api')>()
  return { ...actual, getSystemStatus: vi.fn(actual.getSystemStatus) }
})

function renderCard() {
  const client = createQueryClient()
  client.setDefaultOptions({ queries: { retry: false } })
  return render(
    <QueryClientProvider client={client}>
      <SystemStatusCard />
    </QueryClientProvider>,
  )
}

describe('system status', () => {
  it('renders deterministic mock data without a backend', async () => {
    expect(await getSystemStatus()).toEqual({
      status: 'ok',
      service: 'frontend-development-mock',
    })
  })
  it('loads through React Query, then refetches on demand', async () => {
    const user = userEvent.setup()
    renderCard()
    expect(
      screen.getByRole('status', { name: 'Loading system status' }),
    ).toBeInTheDocument()
    expect(
      await screen.findByText('frontend-development-mock'),
    ).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Refresh' }))
    await waitFor(() =>
      expect(screen.getByRole('button', { name: 'Refresh' })).toBeEnabled(),
    )
  })
  it('renders a safe error alert when a query fails', async () => {
    vi.mocked(getSystemStatus).mockRejectedValueOnce(
      new Error('Service unavailable'),
    )
    const client = createQueryClient()
    client.setDefaultOptions({ queries: { retry: false } })
    render(
      <QueryClientProvider client={client}>
        <SystemStatusCard />
      </QueryClientProvider>,
    )
    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Service unavailable',
    )
  })
})
