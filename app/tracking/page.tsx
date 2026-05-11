// app/tracking/page.tsx
import type { Metadata } from 'next'
import { TrackingPage } from './TrackingPage'

export const metadata: Metadata = {
  title: 'Track Parcel — Parceler',
  description:
    "Real-time parcel tracking from 3,200+ carriers. View your shipment's full delivery timeline and current status on Parceler.",
  alternates: {
    canonical: '/tracking',
  },
}

export default function Page() {
  return <TrackingPage />
}
