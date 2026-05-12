import { apiClient } from '../client'
import type {
  ParcelListResponse,
  ParcelView,
  RegisterParcelInput,
  UpdateParcelInput,
} from '../types/parcel'

export const listParcels = (params: { page?: number; limit?: number } = {}) =>
  apiClient.get<ParcelListResponse>('/parcels', {
    query: { page: params.page ?? 1, limit: params.limit ?? 20 },
  })

export const getParcel = (parcelId: string) =>
  apiClient.get<ParcelView>(`/parcels/${encodeURIComponent(parcelId)}`)

export const registerParcel = (body: RegisterParcelInput) =>
  apiClient.post<ParcelView>('/parcels', body)

export const updateParcel = (parcelId: string, body: UpdateParcelInput) =>
  apiClient.patch<ParcelView>(`/parcels/${encodeURIComponent(parcelId)}`, body)

export const updateParcelCarrier = (parcelId: string, carrierCode: number) =>
  apiClient.patch<ParcelView>(
    `/parcels/${encodeURIComponent(parcelId)}/carrier`,
    { carrierCode },
  )

export const deleteParcel = (parcelId: string) =>
  apiClient.delete<null>(`/parcels/${encodeURIComponent(parcelId)}`)

export const syncParcel = (parcelId: string) =>
  apiClient.post<ParcelView>(`/parcels/${encodeURIComponent(parcelId)}/sync`)
