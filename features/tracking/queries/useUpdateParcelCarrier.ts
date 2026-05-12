'use client'

import { useMutation, useQueryClient } from '@tanstack/react-query'
import { updateParcelCarrier } from '@/shared/api/endpoints/parcels'
import { queryKeys } from '@/shared/query/keys'

export const useUpdateParcelCarrier = (parcelId: string) => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (carrierCode: number) =>
      updateParcelCarrier(parcelId, carrierCode),
    onSuccess: (parcel) => {
      queryClient.setQueryData(queryKeys.parcels.detail(parcel.parcelId), parcel)
      queryClient.invalidateQueries({ queryKey: queryKeys.parcels.all() })
    },
  })
}
