import type { InternalAxiosRequestConfig } from 'axios'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'

beforeEach(() => {
  vi.resetModules()
  delete window.env
})

afterEach(() => {
  vi.unstubAllEnvs()
  delete window.env
})

it.each([
  {
    name: 'the Vite environment',
    buildUrl: 'https://api.moira.test/backend/',
    runtimeUrl: undefined,
    expectedUrl: 'https://api.moira.test/backend/security/me',
  },
  {
    name: 'the injected URL ahead of the Vite environment',
    buildUrl: 'https://build.moira.test/backend',
    runtimeUrl: 'https://runtime.moira.test/api/',
    expectedUrl: 'https://runtime.moira.test/api/security/me',
  },
  {
    name: 'the Vite environment when the runtime placeholder is unresolved',
    buildUrl: 'https://api.moira.test/backend',
    runtimeUrl: '$API_URL',
    expectedUrl: 'https://api.moira.test/backend/security/me',
  },
  {
    name: 'an explicitly configured proxy prefix',
    buildUrl: '/api/',
    runtimeUrl: undefined,
    expectedUrl: '/api/security/me',
  },
])(
  'sends credentialed SDK requests using $name',
  async ({ buildUrl, runtimeUrl, expectedUrl }) => {
    vi.stubEnv('VITE_API_URL', buildUrl)
    if (runtimeUrl !== undefined) {
      window.env = { API_URL: runtimeUrl }
    }

    const { client } = await import('@/lib/api/client.gen')
    const adapter = vi.fn(async (config: InternalAxiosRequestConfig) => ({
      config,
      data: {
        user: {
          name: 'Stella Siegen',
          email: 'stella@example.com',
          nbs_access: { '01': ['01'] },
        },
      },
      headers: {},
      status: 200,
      statusText: 'OK',
    }))
    client.instance.defaults.adapter = adapter

    const { meSecurityMeGet } = await import('@/lib/api')
    const response = await meSecurityMeGet({ throwOnError: true })
    expect(response.data.user.name).toBe('Stella Siegen')

    expect(adapter).toHaveBeenCalledOnce()
    expect(adapter.mock.calls[0]?.[0]).toMatchObject({
      url: expectedUrl,
      withCredentials: true,
    })
  },
)

it('rejects an HTML fallback response instead of accepting it as user data', async () => {
  vi.stubEnv('VITE_API_URL', 'https://api.moira.test')
  const { client } = await import('@/lib/api/client.gen')
  client.instance.defaults.adapter = async (config) => ({
    config,
    data: '<!doctype html><html><body>Moira</body></html>',
    headers: { 'content-type': 'text/html' },
    status: 200,
    statusText: 'OK',
  })

  const { meSecurityMeGet } = await import('@/lib/api')
  await expect(meSecurityMeGet({ throwOnError: true })).rejects.toMatchObject({
    code: 'ERR_BAD_RESPONSE',
  })
})
