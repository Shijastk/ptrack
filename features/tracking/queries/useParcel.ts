'use client'

import { useQuery } from '@tanstack/react-query'
import { getParcel } from '@/shared/api/endpoints/parcels'
import { queryKeys } from '@/shared/query/keys'

export const useParcel = (parcelId: string | null | undefined) =>
  useQuery({
    queryKey: queryKeys.parcels.detail(parcelId ?? ''),
    queryFn: () => getParcel(parcelId as string),
    enabled: Boolean(parcelId),
  })
