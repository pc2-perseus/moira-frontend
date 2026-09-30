import axios from 'axios'
import { describe, expect, it } from 'vitest'
import { malformedResponse, normalizeApiError } from '@/lib/api/errors'

describe('API errors', () => {
  it('normalizes HTTP errors with a safe fallback', () => {
    expect(
      normalizeApiError(
        new axios.AxiosError(
          'internal details',
          'ERR_BAD_RESPONSE',
          undefined,
          undefined,
          {
            data: { detail: 'Unavailable' },
            status: 503,
            statusText: 'Unavailable',
            headers: {},
            config: { headers: new axios.AxiosHeaders() },
          },
        ),
      ),
    ).toMatchObject({
      message: 'Unavailable',
      status: 503,
      code: 'ERR_BAD_RESPONSE',
    })
  })
  it('normalizes network and unknown failures', () => {
    expect(
      normalizeApiError(new axios.AxiosError('socket details')).message,
    ).toMatch(/Unable to connect/)
    expect(normalizeApiError(null).message).toBe(
      'An unexpected error occurred.',
    )
    expect(malformedResponse()).toMatchObject({ code: 'INVALID_RESPONSE' })
  })
})
