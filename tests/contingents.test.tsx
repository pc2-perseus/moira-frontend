import { QueryClientProvider } from '@tanstack/react-query'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { getWorkspace } from '@/features/contingents/api'
import { allocationFor, reportedUsage } from '@/features/contingents/demo-api'
import { ContingentWorkspace } from '@/features/contingents/workspace'
import { createQueryClient } from '@/lib/query-client'

describe('contingent allocations', () => {
  it('calculates absolute allocations recursively for each operator', async () => {
    const workspace = await getWorkspace()
    expect(allocationFor(workspace, 'materials', 'paderborn')).toBe(
      1_200_000 * 0.6 * 0.7 * 0.65,
    )
    expect(allocationFor(workspace, 'materials', 'cologne')).toBe(
      600_000 * 0.5 * 0.6 * 0.5,
    )
    expect(reportedUsage(workspace, 'physics', 'paderborn')).toBe(210_000)
  })

  it('expands hierarchy and renders site-specific values in a table', async () => {
    const user = userEvent.setup()
    render(
      <MemoryRouter>
        <QueryClientProvider client={createQueryClient()}>
          <ContingentWorkspace />
        </QueryClientProvider>
      </MemoryRouter>,
    )
    const expandNaturalSciences = await screen.findByRole('button', {
      name: 'Expand Natural Sciences',
    })
    await user.click(expandNaturalSciences)
    await user.click(
      screen.getByRole('button', { name: 'Expand Institute of Physics' }),
    )
    await user.click(
      screen.getByRole('button', { name: 'Materials Simulation' }),
    )
    const table = screen.getByRole('table', {
      name: 'Allocations and usage for Materials Simulation',
    })
    expect(table).toHaveTextContent('1-42-101')
    expect(table).toHaveTextContent('2-42-101')
    await user.click(
      screen.getByRole('button', { name: 'Collapse Institute of Physics' }),
    )
    expect(
      screen.queryByRole('button', { name: 'Materials Simulation' }),
    ).not.toBeInTheDocument()
  })
})
