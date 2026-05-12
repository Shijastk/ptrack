import type { ParcelEvent, ParcelStatus, ParcelView } from '@/shared/api/types/parcel'

export const PROGRESS_STEPS = ['Picked up', 'In transit', 'Out for delivery', 'Delivered'] as const

export type ProgressIndex = 0 | 1 | 2 | 3

export const statusToStepIndex = (status: ParcelStatus): ProgressIndex => {
  switch (status) {
    case 'pending':
    case 'info_received':
      return 0
    case 'in_transit':
      return 1
    case 'out_for_delivery':
      return 2
    case 'delivered':
      return 3
    case 'exception':
    case 'expired':
    case 'unregistered':
    default:
      return 0
  }
}

const STATUS_LABEL: Record<ParcelStatus, string> = {
  pending: 'Awaiting carrier scan',
  info_received: 'Label created',
  in_transit: 'In transit',
  out_for_delivery: 'Out for delivery',
  delivered: 'Delivered',
  exception: 'Delivery exception',
  expired: 'Tracking expired',
  unregistered: 'Carrier not identified',
}

const STATUS_HEADLINE: Record<ParcelStatus, string> = {
  pending: 'We’re waiting for the first scan',
  info_received: 'Your label is ready — handover pending',
  in_transit: 'Your parcel is on its way',
  out_for_delivery: 'Your parcel is arriving today',
  delivered: 'Your parcel has been delivered',
  exception: 'There’s a problem with delivery',
  expired: 'Tracking is no longer being updated',
  unregistered: 'Pick a carrier to start tracking',
}

export const statusLabel = (status: ParcelStatus) => STATUS_LABEL[status]
export const statusHeadline = (status: ParcelStatus) => STATUS_HEADLINE[status]

export const sortedEvents = (events: ParcelEvent[]): ParcelEvent[] => {
  // Treat as unordered; sort newest first.
  return [...events].sort((a, b) => {
    const ta = a.at ? new Date(a.at).getTime() : 0
    const tb = b.at ? new Date(b.at).getTime() : 0
    return tb - ta
  })
}

export const locationLabel = (
  loc: ParcelView['origin'] | ParcelView['destination'],
): string => {
  if (!loc) return '—'
  const parts = [loc.city, loc.state, loc.country].filter(Boolean)
  return parts.length ? parts.join(', ') : '—'
}
