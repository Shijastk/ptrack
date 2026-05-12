import type { Metadata } from 'next'
import { TrackingsList } from './TrackingsList'

export const metadata: Metadata = {
  title: 'All Trackings — Parceler',
  description:
    'See every parcel you are tracking on Parceler. Status, latest scan and estimated delivery for each shipment in one place.',
  alternates: {
    canonical: '/trackings',
  },
}

export default function Page() {
  return <TrackingsList />
}
