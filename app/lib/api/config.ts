export const apiConfig = {
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  useMock: import.meta.env.VITE_USE_MOCK_API !== 'false',
} as const
