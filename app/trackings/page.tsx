import type { Metadata } from 'next'
import { TrackingsList } from './TrackingsList'

export const metadata: Metadata = {
  title: 'All Trackings — Parceler',
  description:
    'See every parcel you are tracking on Parceler. Status, latest scan and estimated delivery for each shipment in one place.',
  // User-specific dashboard, not a marketing page — keep out of the index.
  robots: { index: false, follow: true },
}

export default function Page() {
  return <TrackingsList />
}
