'use client'

import { useMutation, useQueryClient } from '@tanstack/react-query'
import { updateParcel } from '@/lib/api/endpoints/parcels'
import type { UpdateParcelInput } from '@/lib/api/types/parcel'
import { queryKeys } from '@/lib/query/keys'

export const useUpdateParcel = (parcelId: string) => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (input: UpdateParcelInput) => updateParcel(parcelId, input),
    onSuccess: (parcel) => {
      queryClient.setQueryData(queryKeys.parcels.detail(parcel.parcelId), parcel)
      queryClient.invalidateQueries({ queryKey: queryKeys.parcels.all() })
    },
  })
}
