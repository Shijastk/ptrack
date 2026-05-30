import type { Metadata } from 'next'
import { headers } from 'next/headers'
import { ParcelDetail } from './ParcelDetail'

export const metadata: Metadata = {
  title: 'Track Parcel — Parceler',
  description:
    "Real-time parcel tracking from 3,200+ carriers. View your shipment's full delivery timeline and current status on Parceler.",
  // Per-parcel pages are unbounded, user-specific, and may expose shipment data.
  // Keep them out of the index (and don't spend crawl budget here); robots.txt
  // also disallows /tracking/ as a second layer.
  robots: { index: false, follow: false },
}

export default async function Page({
  params,
}: {
  params: Promise<{ parcelId: string }>
}) {
  const { parcelId } = await params
  const headerList = await headers()
  const host = headerList.get('x-forwarded-host') ?? headerList.get('host') ?? ''
  const proto = headerList.get('x-forwarded-proto') ?? 'http'
  const shareUrl = host ? `${proto}://${host}/tracking/${parcelId}` : `/tracking/${parcelId}`
  return <ParcelDetail parcelId={parcelId} shareUrl={shareUrl} />
}
