export type ParcelStatus =
  | 'pending'
  | 'info_received'
  | 'in_transit'
  | 'out_for_delivery'
  | 'delivered'
  | 'exception'
  | 'expired'
  | 'unregistered'

export type ParcelEvent = {
  at: string
  description: string
  location: string | null
  stage: string | null
}

export type ParcelView = {
  parcelId: string
  userId: string
  trackingNumber: string
  carrierCode: number | null
  carrierName: string | null
  title: string | null
  sendAlerts: boolean
  status: ParcelStatus
  subStatus: string | null
  lastEvent: ParcelEvent | null
  estimatedDelivery: { from: string | null; to: string | null } | null
  origin: { country: string | null; state: string | null; city: string | null } | null
  destination: {
    country: string | null
    state: string | null
    city: string | null
  } | null
  events: ParcelEvent[]
  lastSyncedAt: string | null
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export type ParcelListResponse = {
  items: ParcelView[]
  totalCount: number
  page: number
  limit: number
}

export type RegisterParcelInput = {
  trackingNumber: string
  carrierCode?: number
  title?: string
  sendAlerts?: boolean
}

export type UpdateParcelInput = {
  title?: string | null
  sendAlerts?: boolean
}
