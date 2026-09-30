import { QueryClientProvider } from '@tanstack/react-query'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { describe, expect, it } from 'vitest'
import Home from '@/routes/home'
import { createQueryClient } from '@/lib/query-client'

describe('application', () => {
  it('renders the home screen', () => {
    render(
      <MemoryRouter>
        <QueryClientProvider client={createQueryClient()}>
          <Home />
        </QueryClientProvider>
      </MemoryRouter>,
    )
    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument()
    expect(
      screen.getByRole('link', { name: 'Explore API architecture' }),
    ).toHaveAttribute('href', '/api-demo')
  })
})
