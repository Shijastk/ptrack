import Image from 'next/image'
import {
  CARRIER_DIRECTORY,
  CATEGORY_LABELS,
  type CarrierCategory,
  type DirectoryCarrier,
} from './carrierSource'

export interface Carrier {
  id: string
  name: string
  domain?: string
  logo: React.ReactNode
  category: CarrierCategory
  country?: string
  region?: string
  numericId?: string
}

function makeLogo(c: DirectoryCarrier): React.ReactNode {
  if (!c.logoUrl) return null
  return (
    <Image
      src={c.logoUrl}
      alt={`${c.name} logo`}
      width={120}
      height={120}
      className="h-full w-full object-contain"
      unoptimized
    />
  )
}

function toCarrier(c: DirectoryCarrier): Carrier {
  return {
    id: c.id,
    name: c.name,
    domain: c.domain,
    category: c.category,
    country: c.country,
    region: c.region,
    numericId: c.numericId,
    logo: makeLogo(c),
  }
}

export const popularCarriers: Carrier[] = CARRIER_DIRECTORY
  .filter((c) => c.popular)
  .map(toCarrier)

// Full directory is ~9,200 entries — exposed for search but not all rendered at once.
export const allCarriers: Carrier[] = CARRIER_DIRECTORY.map(toCarrier)

export const carrierCategories = CATEGORY_LABELS
