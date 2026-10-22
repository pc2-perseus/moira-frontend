import type { CreateClientConfig } from '@/lib/api/client.gen'

declare global {
  interface Window {
    env?: { API_URL?: string }
  }
}

export function getApiBaseUrl(): string {
  if (
    typeof window !== 'undefined' &&
    window.env?.API_URL &&
    window.env.API_URL !== '$API_URL'
  ) {
    return window.env.API_URL.replace(/\/+$/, '')
  }

  return import.meta.env.VITE_API_URL?.replace(/\/+$/, '') as string
}

export const createClientConfig: CreateClientConfig = (config) => ({
  ...config,
  baseURL: getApiBaseUrl(),
  withCredentials: true,
  transitional: { silentJSONParsing: false },
})
