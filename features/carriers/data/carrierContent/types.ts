// Per-carrier SEO content. Generated offline (see scripts/generate-carrier-content),
// reviewed, and committed as static JSON under ./generated/<slug>.json.
// Only carriers listed in ./manifest.ts (CARRIER_CONTENT_SLUGS) are treated as
// having reviewed content and are indexed / added to the sitemap.

export interface CarrierContentService {
  name: string
  blurb: string
}

export interface CarrierContentFAQ {
  q: string
  a: string
}

export interface CarrierContentFacts {
  hq?: string
  founded?: string
  countriesServed?: string
  shippingTypes?: string[]
  trackingFormatNote?: string
  supportHours?: string
}

export interface CarrierContent {
  slug: string
  /** Unique 2–4 sentence hero intro, carrier-specific angle. */
  intro: string
  /** 1–2 paragraph entity overview (history, scale, specialization). */
  aboutLong: string
  services: CarrierContentService[]
  facts: CarrierContentFacts
  /** Carrier-specific steps for tracking on the carrier's own site. */
  trackingGuide: string[]
  faqs: CarrierContentFAQ[]
  /** Only reviewed content is shipped/indexed. */
  reviewed: boolean
}
