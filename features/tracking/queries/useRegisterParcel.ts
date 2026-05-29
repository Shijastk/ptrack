'use client'

import { useMutation, useQueryClient } from '@tanstack/react-query'
import { registerParcel } from '@/lib/api/endpoints/parcels'
import type { RegisterParcelInput } from '@/lib/api/types/parcel'
import { queryKeys } from '@/lib/query/keys'

export const useRegisterParcel = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (input: RegisterParcelInput) => registerParcel(input),
    onSuccess: (parcel) => {
      queryClient.setQueryData(queryKeys.parcels.detail(parcel.parcelId), parcel)
      queryClient.invalidateQueries({ queryKey: queryKeys.parcels.all() })
    },
  })
}
