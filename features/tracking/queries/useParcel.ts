'use client'

import { useQuery } from '@tanstack/react-query'
import { getParcel } from '@/lib/api/endpoints/parcels'
import { queryKeys } from '@/lib/query/keys'

export const useParcel = (parcelId: string | null | undefined) =>
  useQuery({
    queryKey: queryKeys.parcels.detail(parcelId ?? ''),
    queryFn: () => getParcel(parcelId as string),
    enabled: Boolean(parcelId),
  })
