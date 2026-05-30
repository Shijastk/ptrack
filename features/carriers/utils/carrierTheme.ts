// carrierTheme.ts — per-carrier visual + structural differentiation.
//
// Two things live here, both keyed off the carrier itself so that no two
// detail pages render as the exact same template:
//   1. getCarrierAccent() — a contrast-safe brand color for accents.
//   2. CATEGORY_PROFILE   — category-specific copy + section ordering.

import {
  isLightColor,
  type CarrierCategory,
  type DirectoryCarrier,
} from '@/features/carriers/data/carrierDirectory'

/** Parceler's house orange — the accent fallback. Mirrors --color-orange. */
export const BRAND_ORANGE = '#F97316'

/**
 * A readable brand accent for a carrier on a white background. Prefers the
 * carrier's primary brand color, then its secondary accent, and falls back to
 * Parceler orange when both are too light to read as text/borders.
 */
export function getCarrierAccent(carrier: DirectoryCarrier): string {
  for (const candidate of [carrier.color, carrier.accent]) {
    if (candidate && !isLightColor(candidate)) return candidate
  }
  return BRAND_ORANGE
}

/** Section keys the detail page can render, in a category-defined order. */
export type CarrierSectionKey =
  | 'about'
  | 'services'
  | 'highlight'
  | 'howto'
  | 'comparison'

export interface CategoryHighlightPoint {
  title: string
  body: string
}

export interface CategoryProfile {
  /** Eyebrow shown above the hero H1. */
  eyebrow: string
  /** One-line positioning line under the hero intro. `{name}` is replaced. */
  tagline: string
  /** The category-specific highlight band rendered mid-page. */
  highlight: {
    label: string
    title: string
    blurb: string
    points: CategoryHighlightPoint[]
  }
  /** Order in which the mid-page sections render for this category. */
  sectionOrder: CarrierSectionKey[]
}

// Each category gets a distinct narrative angle, highlight band, and section
// order so an express page reads (and is laid out) differently from a postal
// or regional one.
export const CATEGORY_PROFILE: Record<CarrierCategory, CategoryProfile> = {
  express: {
    eyebrow: 'International Express',
    tagline:
      'Time-definite, cross-border shipping — expect customs and clearance events on the way to you.',
    highlight: {
      label: 'Built for crossing borders',
      title: 'What makes an express shipment different',
      blurb:
        'Express carriers fly parcels between countries on a guaranteed timetable, so the tracking timeline looks different from a domestic delivery.',
      points: [
        {
          title: 'Customs clearance events',
          body: 'International parcels are scanned through import clearance — a normal step that can briefly pause movement.',
        },
        {
          title: 'Duties & taxes',
          body: 'The destination country may charge import duty or VAT; watch tracking for a payment request that can hold delivery.',
        },
        {
          title: 'Air-hub routing',
          body: 'Shipments often pass through an intercontinental hub before the final local courier leg, adding transit scans.',
        },
        {
          title: 'Time-definite delivery',
          body: 'Most express services commit to a delivery window, so an ETA on the tracking page is usually reliable.',
        },
      ],
    },
    sectionOrder: ['highlight', 'about', 'services', 'howto', 'comparison'],
  },
  postal: {
    eyebrow: 'National Postal Service',
    tagline:
      'Universal service to every address — both domestic mail and parcels handed over from foreign posts.',
    highlight: {
      label: 'How national post moves a parcel',
      title: 'What to expect from a postal delivery',
      blurb:
        'National posts run the widest delivery network in their country, which shapes both the speed and the tracking detail you see.',
      points: [
        {
          title: 'Delivery to every address',
          body: 'Universal-service rules mean the post reaches addresses private couriers often skip — rural routes, PO boxes, islands.',
        },
        {
          title: 'Inbound international handoff',
          body: 'Parcels from abroad are passed to the local post for the last leg, so tracking can switch carriers at the border.',
        },
        {
          title: 'Economy timelines',
          body: 'Standard and economy postal classes trade speed for cost, so gaps between scans are common and usually fine.',
        },
        {
          title: 'Collection options',
          body: 'Missed deliveries are typically held at a local post office or collection point for pickup with ID.',
        },
      ],
    },
    sectionOrder: ['about', 'highlight', 'services', 'howto', 'comparison'],
  },
  regional: {
    eyebrow: 'Regional & Last-Mile Carrier',
    tagline:
      'Local coverage and last-mile delivery — most often the final leg of a marketplace or e-commerce order.',
    highlight: {
      label: 'Where this carrier fits',
      title: 'What a regional carrier handles',
      blurb:
        'Regional and last-mile carriers specialise in a country or area, frequently picking up where a larger network or marketplace leaves off.',
      points: [
        {
          title: 'Last-mile delivery',
          body: 'They often handle just the final leg to your door after a marketplace or partner network moves the parcel into the region.',
        },
        {
          title: 'Focused coverage area',
          body: 'Deep coverage in their home country or region means dense scans locally and fewer once a parcel leaves that area.',
        },
        {
          title: 'Marketplace volume',
          body: 'Much of their work is e-commerce, so tracking numbers commonly arrive straight from a store rather than the carrier.',
        },
        {
          title: 'Lockers & pickup points',
          body: 'Many offer parcel lockers or pickup points as an alternative to a doorstep delivery attempt.',
        },
      ],
    },
    sectionOrder: ['about', 'services', 'highlight', 'howto', 'comparison'],
  },
}

export function getCategoryProfile(category: CarrierCategory): CategoryProfile {
  return CATEGORY_PROFILE[category]
}
