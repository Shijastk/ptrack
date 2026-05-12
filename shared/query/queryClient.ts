import { QueryClient } from '@tanstack/react-query'
import { isApiError } from '@/shared/api/errors'

let client: QueryClient | null = null

export const getQueryClient = (): QueryClient => {
  if (client) return client
  client = new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 30_000,
        refetchOnWindowFocus: false,
        retry: (failureCount, err) => {
          // Don't retry auth or client errors — let the wrapper handle 401.
          if (isApiError(err)) {
            if (err.status >= 400 && err.status < 500) return false
          }
          return failureCount < 2
        },
      },
      mutations: {
        retry: false,
      },
    },
  })
  return client
}
