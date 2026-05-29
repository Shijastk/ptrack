import { CarriersDirectory } from './CarriersDirectory'
import { CARRIER_DIRECTORY } from '@/features/carriers/data/carrierSource'
import { JsonLd } from '@/components/seo/JsonLd'
import { buildPageMetadata } from '@/lib/seo/metadata'
import { breadcrumbLd, collectionPageLd } from '@/lib/seo/jsonLd'

const DESCRIPTION =
  'Track packages from over 3,200+ carriers worldwide. Search and browse FedEx, UPS, DHL, USPS, Blue Dart, Delhivery, and more.'

export const metadata = buildPageMetadata({
  title: 'All Supported Carriers',
  description: DESCRIPTION,
  path: '/carriers',
})

export default function CarriersPage() {
  return (
    <>
      <JsonLd
        data={collectionPageLd({
          name: 'All Supported Carriers',
          description: DESCRIPTION,
          path: '/carriers',
          count: CARRIER_DIRECTORY.length,
        })}
      />
      <JsonLd
        data={breadcrumbLd([
          { name: 'Home', path: '/' },
          { name: 'Carriers', path: '/carriers' },
        ])}
      />
      <CarriersDirectory />
    </>
  )
}
