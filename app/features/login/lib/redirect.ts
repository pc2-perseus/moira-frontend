export const RETURN_PATH_KEY = 'moira:return-path'

export function safeReturnPath(value: unknown): string | null {
  if (
    typeof value !== 'string' ||
    !value.startsWith('/') ||
    value.startsWith('//') ||
    value.includes('\\')
  ) {
    return null
  }

  const url = new URL(value, window.location.origin)
  if (url.origin !== window.location.origin || url.pathname === '/login') {
    return null
  }

  return `${url.pathname}${url.search}${url.hash}`
}
