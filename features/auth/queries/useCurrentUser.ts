'use client'

import { useQuery } from '@tanstack/react-query'
import { getProfile } from '@/shared/api/endpoints/users'
import { isApiError } from '@/shared/api/errors'
import { queryKeys } from '@/shared/query/keys'

export const useCurrentUser = () =>
  useQuery({
    queryKey: queryKeys.users.profile(),
    queryFn: getProfile,
    retry: (failureCount, err) => {
      if (isApiError(err) && err.code === 'UNAUTHORIZED') return false
      return failureCount < 1
    },
  })
