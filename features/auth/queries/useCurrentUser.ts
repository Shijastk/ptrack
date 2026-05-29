'use client'

import { useQuery } from '@tanstack/react-query'
import { getProfile } from '@/lib/api/endpoints/users'
import { isApiError } from '@/lib/api/errors'
import { queryKeys } from '@/lib/query/keys'

export const useCurrentUser = () =>
  useQuery({
    queryKey: queryKeys.users.profile(),
    queryFn: getProfile,
    retry: (failureCount, err) => {
      if (isApiError(err) && err.code === 'UNAUTHORIZED') return false
      return failureCount < 1
    },
  })
