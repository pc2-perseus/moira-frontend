import { QueryClientProvider } from '@tanstack/react-query'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { describe, expect, it } from 'vitest'
import Home from '@/routes/home'
import { createQueryClient } from '@/lib/query-client'

describe('application', () => {
  it('renders the contingent workspace in mock mode', async () => {
    render(
      <MemoryRouter>
        <QueryClientProvider client={createQueryClient()}>
          <Home />
        </QueryClientProvider>
      </MemoryRouter>,
    )
    expect(
      await screen.findByRole('table', {
        name: 'Allocations and usage for Example University',
      }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('list', { name: 'Organization hierarchy' }),
    ).toBeInTheDocument()
  })
})
