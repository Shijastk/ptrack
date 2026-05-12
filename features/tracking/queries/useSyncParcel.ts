'use client'

import { useMutation, useQueryClient } from '@tanstack/react-query'
import { syncParcel } from '@/shared/api/endpoints/parcels'
import { queryKeys } from '@/shared/query/keys'

export const useSyncParcel = (parcelId: string) => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: () => syncParcel(parcelId),
    onSuccess: (parcel) => {
      queryClient.setQueryData(queryKeys.parcels.detail(parcel.parcelId), parcel)
    },
  })
}
