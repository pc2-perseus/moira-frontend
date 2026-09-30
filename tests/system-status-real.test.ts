import type { AxiosAdapter } from 'axios'
import { afterEach, describe, expect, it, vi } from 'vitest'

vi.mock('@/lib/api/config', () => ({
  apiConfig: { baseURL: '/api', useMock: false },
}))

import { getSystemStatus } from '@/features/system-status/api'
import { apiAxios } from '@/lib/api/axios'

const originalAdapter = apiAxios.defaults.adapter

afterEach(() => {
  apiAxios.defaults.adapter = originalAdapter
})

describe('real API mode', () => {
  it('uses the generated SDK and the shared Axios instance', async () => {
    const adapter = vi.fn<AxiosAdapter>(async (config) => ({
      config,
      data: { status: 'ok', service: 'real-service' },
      headers: {},
      status: 200,
      statusText: 'OK',
    }))
    apiAxios.defaults.adapter = adapter

    expect(await getSystemStatus()).toEqual({
      status: 'ok',
      service: 'real-service',
    })
    expect(adapter).toHaveBeenCalledOnce()
    expect(adapter.mock.calls[0]?.[0].url).toBe('/api/health')
  })

  it('rejects malformed backend responses', async () => {
    apiAxios.defaults.adapter = async (config) => ({
      config,
      data: { wrong: 'shape' },
      headers: {},
      status: 200,
      statusText: 'OK',
    })
    await expect(getSystemStatus()).rejects.toMatchObject({
      code: 'INVALID_RESPONSE',
    })
  })

  it('preserves normalized HTTP status errors from the shared interceptor', async () => {
    apiAxios.defaults.adapter = async (config) => {
      throw new (await import('axios')).AxiosError(
        'Internal server details',
        'ERR_BAD_RESPONSE',
        config,
        undefined,
        {
          config,
          data: { detail: 'Temporarily unavailable' },
          headers: {},
          status: 503,
          statusText: 'Unavailable',
        },
      )
    }
    await expect(getSystemStatus()).rejects.toMatchObject({
      message: 'Temporarily unavailable',
      status: 503,
    })
  })
})
