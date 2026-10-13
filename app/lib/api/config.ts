declare global {
  interface Window {
    env?: {
      VITE_API_URL?: string
    }
  }
}

const injectedBaseUrl =
  typeof window !== 'undefined' &&
  window.env?.VITE_API_URL &&
  window.env.VITE_API_URL !== '$VITE_API_URL'
    ? window.env.VITE_API_URL
    : undefined

export const apiConfig = {
  baseURL: injectedBaseUrl ?? import.meta.env.VITE_API_BASE_URL ?? '/api',
  useMock: import.meta.env.VITE_USE_MOCK_API !== 'false',
} as const
