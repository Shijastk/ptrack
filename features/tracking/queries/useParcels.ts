'use client'

import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { listParcels } from '@/shared/api/endpoints/parcels'
import { queryKeys } from '@/shared/query/keys'

export const useParcels = (
  params: { page?: number; limit?: number; enabled?: boolean } = {},
) => {
  const page = params.page ?? 1
  const limit = params.limit ?? 20
  return useQuery({
    queryKey: queryKeys.parcels.list({ page, limit }),
    queryFn: () => listParcels({ page, limit }),
    enabled: params.enabled ?? true,
    placeholderData: keepPreviousData,
  })
}
