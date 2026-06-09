// Server-side resolution of a transit lane slug into real coordinates.
//
// Country endpoints resolve instantly from the committed country centroids.
// City endpoints are geocoded on demand via Photon (the same free geocoder the
// live widget uses). Resolution is wrapped in React `cache()` so a single page
// render geocodes each lane once and shares the result between generateMetadata
// and the page body. Results are then cached as static HTML by ISR, so a given
// lane only geocodes again when it revalidates.
//
// If a city can't be geocoded (Photon down, no match in the stated country) the
// lane resolves to null and the page 404s; the next request retries.

import { cache } from 'react'
import { COUNTRY_BY_CODE } from '@/features/tools/data/countries'
import {
  citySlug,
  parseTransitSlug,
  type LaneEndpointSlug,
} from '@/features/tools/data/routes'
import { searchPlaces } from '@/features/tools/logic/places'
import { countryPoint, type Point } from '@/features/tools/logic/transit'

export interface LaneEndpoint {
  /** Display name, e.g. "Mumbai" or "India". */
  name: string
  /** ISO country code, e.g. "IN". */
  countryCode: string
  /** Country display name, e.g. "India" (for customs / domestic copy). */
  countryName: string
  /** Geographic region label (for context copy). */
  region: string
  /** Whether this endpoint is a specific city vs a whole country. */
  isCity: boolean
  point: Point
}

async function resolveEndpoint(ep: LaneEndpointSlug): Promise<LaneEndpoint | null> {
  const country = COUNTRY_BY_CODE.get(ep.code)
  if (!country) return null

  if (ep.kind === 'country') {
    const point = countryPoint(ep.code)
    if (!point) return null
    return {
      name: country.name,
      countryCode: ep.code,
      countryName: country.name,
      region: country.region,
      isCity: false,
      point,
    }
  }

  // City endpoint — geocode the name within the stated country.
  const query = ep.city.replace(/-/g, ' ')
  const results = await searchPlaces(`${query} ${country.name}`, undefined, 6)
  const hit =
    results.find((r) => r.countryCode === ep.code) ?? results[0] ?? null
  if (!hit || hit.countryCode !== ep.code) return null

  return {
    name: hit.label.split(',')[0].trim(),
    countryCode: ep.code,
    countryName: country.name,
    region: country.region,
    isCity: true,
    point: { lat: hit.lat, lng: hit.lng, source: 'postcode', label: hit.label },
  }
}

/** The slug fragment a resolved endpoint canonicalises to. */
export function endpointSlug(ep: LaneEndpoint): string {
  return ep.isCity ? citySlug(ep.name, ep.countryCode) : ep.countryCode.toLowerCase()
}

/**
 * The canonical slug for a resolved lane, built from the *resolved* names. So
 * `delhi-in-...` and `new-delhi-in-...` both canonicalise to `new-delhi-in-...`,
 * collapsing duplicate URLs onto one indexable page.
 */
export function laneCanonicalSlug(lane: ResolvedLane): string {
  return `${endpointSlug(lane.from)}-to-${endpointSlug(lane.to)}`
}

export interface ResolvedLane {
  from: LaneEndpoint
  to: LaneEndpoint
}

/**
 * Resolve a full lane slug to both endpoints, or null if the slug is invalid,
 * an endpoint can't be resolved, or both endpoints land on the same point.
 * Memoised per request via React cache().
 */
export const resolveLane = cache(
  async (slug: string): Promise<ResolvedLane | null> => {
    const parsed = parseTransitSlug(slug)
    if (!parsed) return null
    const [from, to] = await Promise.all([
      resolveEndpoint(parsed.from),
      resolveEndpoint(parsed.to),
    ])
    if (!from || !to) return null
    if (from.point.lat === to.point.lat && from.point.lng === to.point.lng) {
      return null
    }
    return { from, to }
  },
)
