'use client'

import { useMutation, useQueryClient } from '@tanstack/react-query'
import { deviceLogin } from '@/shared/api/endpoints/auth'
import type { DeviceLoginRequest } from '@/shared/api/types/auth'
import { queryKeys } from '@/shared/query/keys'

export const useDeviceLogin = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (input: DeviceLoginRequest) => deviceLogin(input),
    onSuccess: ({ user }) => {
      queryClient.setQueryData(queryKeys.users.profile(), user)
    },
  })
}
