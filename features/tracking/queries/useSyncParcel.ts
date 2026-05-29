'use client'

import { useMutation, useQueryClient } from '@tanstack/react-query'
import { syncParcel } from '@/lib/api/endpoints/parcels'
import { queryKeys } from '@/lib/query/keys'

export const useSyncParcel = (parcelId: string) => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: () => syncParcel(parcelId),
    onSuccess: (parcel) => {
      queryClient.setQueryData(queryKeys.parcels.detail(parcel.parcelId), parcel)
    },
  })
}
