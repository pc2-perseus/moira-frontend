import axios from 'axios'

export type ApiError = {
  message: string
  status?: number
  code?: string
}

function responseMessage(data: unknown): string | undefined {
  if (typeof data !== 'object' || data === null) return undefined
  if ('detail' in data && typeof data.detail === 'string') return data.detail
  if ('message' in data && typeof data.message === 'string') return data.message
  return undefined
}

export function normalizeApiError(error: unknown): ApiError {
  // The shared Axios interceptor has already normalized this error.
  if (
    error !== null &&
    typeof error === 'object' &&
    'message' in error &&
    typeof error.message === 'string' &&
    (!('status' in error) || typeof error.status === 'number') &&
    (!('code' in error) || typeof error.code === 'string')
  ) {
    if (!(error instanceof Error) && !axios.isAxiosError(error)) {
      return error as ApiError
    }
  }
  if (axios.isAxiosError(error)) {
    const status = error.response?.status
    return {
      message: status
        ? responseMessage(error.response?.data) || `Request failed (${status})`
        : 'Unable to connect to the API. Check your connection and try again.',
      ...(status === undefined ? {} : { status }),
      ...(error.code ? { code: error.code } : {}),
    }
  }
  if (error instanceof Error) {
    return { message: error.message || 'An unexpected error occurred.' }
  }
  return { message: 'An unexpected error occurred.' }
}

export function malformedResponse(): ApiError {
  return {
    message: 'The API returned an invalid response.',
    code: 'INVALID_RESPONSE',
  }
}
