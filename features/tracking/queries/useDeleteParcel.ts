'use client'

import { useMutation, useQueryClient } from '@tanstack/react-query'
import { deleteParcel } from '@/lib/api/endpoints/parcels'
import { queryKeys } from '@/lib/query/keys'

export const useDeleteParcel = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (parcelId: string) => deleteParcel(parcelId),
    onSuccess: (_, parcelId) => {
      queryClient.removeQueries({ queryKey: queryKeys.parcels.detail(parcelId) })
      queryClient.invalidateQueries({ queryKey: queryKeys.parcels.all() })
    },
  })
}
