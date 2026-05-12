'use client'

import { useMutation, useQueryClient } from '@tanstack/react-query'
import { importAccept, importDecline } from '@/shared/api/endpoints/auth'
import { queryKeys } from '@/shared/query/keys'

export const useAcceptImport = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (importToken: string) => importAccept({ importToken }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.parcels.all() })
    },
  })
}

export const useDeclineImport = () =>
  useMutation({
    mutationFn: (importToken: string) => importDecline({ importToken }),
  })
