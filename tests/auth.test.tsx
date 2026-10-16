import { Component, Suspense, type ReactNode } from 'react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import axios, { type AxiosAdapter } from 'axios'
import { render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { useCurrentUser } from '@/hooks/useCurrentUser.ts'
import { apiAxios } from '@/lib/api/axios'

const originalAdapter = apiAxios.defaults.adapter

afterEach(() => {
  apiAxios.defaults.adapter = originalAdapter
})

function CurrentUser() {
  const { data: user } = useCurrentUser()
  return <p>{user.email}</p>
}

class TestErrorBoundary extends Component<
  { children: ReactNode },
  { error: Error | null }
> {
  state: { error: Error | null } = { error: null }

  static getDerivedStateFromError(error: Error) {
    return { error }
  }

  render() {
    if (this.state.error) {
      return <p role="alert">{this.state.error.message}</p>
    }
    return this.props.children
  }
}

function renderCurrentUser() {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  })

  return render(
    <QueryClientProvider client={queryClient}>
      <TestErrorBoundary>
        <Suspense fallback={<p role="status">Loading</p>}>
          <CurrentUser />
        </Suspense>
      </TestErrorBoundary>
    </QueryClientProvider>,
  )
}

describe('useCurrentUser', () => {
  it('returns the generated API user', async () => {
    const adapter: AxiosAdapter = async (config) => ({
      config,
      data: {
        name: 'Test User',
        email: 'test@example.com',
        nbs: 'Example',
        betreiberstandorte: [],
      },
      headers: {},
      status: 200,
      statusText: 'OK',
    })
    apiAxios.defaults.adapter = adapter

    renderCurrentUser()

    expect(await screen.findByText('test@example.com')).toBeInTheDocument()
  })

  it('raises when the API responds with 401', async () => {
    apiAxios.defaults.adapter = async (config) => {
      throw new axios.AxiosError(
        'Unauthorized',
        'ERR_BAD_REQUEST',
        config,
        undefined,
        {
          config,
          data: { detail: 'User not authorized' },
          headers: {},
          status: 401,
          statusText: 'Unauthorized',
        },
      )
    }

    renderCurrentUser()

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'User is not authenticated.',
    )
  })
})
