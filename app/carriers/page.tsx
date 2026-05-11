// app/carriers/page.tsx
import type { Metadata } from 'next'
import { CarriersDirectory } from './CarriersDirectory'

export const metadata: Metadata = {
  title: 'All Supported Carriers — Parceler',
  description:
    'Track packages from over 3,200+ carriers worldwide. Search and browse FedEx, UPS, DHL, USPS, Blue Dart, Delhivery, and more.',
  alternates: { canonical: '/carriers' },
}

export default function CarriersPage() {
  return <CarriersDirectory />
}
