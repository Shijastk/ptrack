import { CarriersDirectory } from './CarriersDirectory'
import { CarrierTrackingGuide } from '@/components/sections/carriers/CarrierTrackingGuide'
import { VISIBLE_CARRIERS } from '@/features/carriers/data/carrierSource'
import { JsonLd } from '@/components/seo/JsonLd'
import { buildPageMetadata } from '@/lib/seo/metadata'
import { breadcrumbLd, collectionPageLd } from '@/lib/seo/jsonLd'

const DESCRIPTION =
  'Track packages from over 3,200+ carriers worldwide. Search and browse FedEx, UPS, DHL, USPS, Royal Mail, Aramex, Blue Dart, Delhivery, India Post and more — all in one free tracker.'

export const metadata = buildPageMetadata({
  title: 'All Supported Carriers',
  description: DESCRIPTION,
  path: '/carriers',
  keywords: [
    'carrier tracking',
    'courier tracking',
    'supported carriers',
    'all carriers tracking',
    'multi carrier tracking',
    'postal tracking',
    'FedEx tracking',
    'UPS tracking',
    'DHL tracking',
    'USPS tracking',
    'Royal Mail tracking',
    'India Post tracking',
    'Delhivery tracking',
    'Blue Dart tracking',
  ],
})

export default function CarriersPage() {
  return (
    <>
      <JsonLd
        data={collectionPageLd({
          name: 'All Supported Carriers',
          description: DESCRIPTION,
          path: '/carriers',
          count: VISIBLE_CARRIERS.length,
        })}
      />
      <JsonLd
        data={breadcrumbLd([
          { name: 'Home', path: '/' },
          { name: 'Carriers', path: '/carriers' },
        ])}
      />
      <CarriersDirectory carriers={VISIBLE_CARRIERS} />
      <CarrierTrackingGuide />
    </>
  )
}
