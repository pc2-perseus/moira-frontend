import axios from 'axios'

export function errorMessage(
  error: unknown,
  fallback = 'Unable to complete this change. Please try again.',
) {
  const detail: unknown = axios.isAxiosError(error)
    ? error.response?.data?.detail
    : undefined

  return typeof detail === 'string' ? detail : fallback
}
