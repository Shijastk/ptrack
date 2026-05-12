import type { Metadata } from 'next'
import { LegacyTrackingRedirect } from './LegacyTrackingRedirect'

export const metadata: Metadata = {
  title: 'Track Parcel — Parceler',
  description:
    "Real-time parcel tracking from 3,200+ carriers. View your shipment's full delivery timeline and current status on Parceler.",
  alternates: {
    canonical: '/tracking',
  },
}

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ number?: string; carrier?: string }>
}) {
  const params = await searchParams
  return (
    <LegacyTrackingRedirect
      trackingNumber={params.number ?? ''}
      carrierSlug={params.carrier ?? ''}
    />
  )
}
