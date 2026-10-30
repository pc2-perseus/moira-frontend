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

it('sends credentialed SDK requests using the runtime URL ahead of the build URL', async () => {
  vi.stubEnv('VITE_API_URL', 'https://build.moira.test/backend')
  window.env = { API_URL: 'https://runtime.moira.test/api/' }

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
    url: 'https://runtime.moira.test/api/security/me',
    withCredentials: true,
  })
})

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
