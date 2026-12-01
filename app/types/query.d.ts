import '@tanstack/react-query'

interface MutationMeta extends Record<string, unknown> {
  successMessage?: string
  errorMessage?: (error: unknown) => string
}

declare module '@tanstack/react-query' {
  interface Register {
    mutationMeta: MutationMeta
  }
}
