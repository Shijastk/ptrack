// Lane helpers for the transit‑time pages.
//
// Lane pages are generated ON DEMAND: there is no build‑time registry and no
// build‑time prerendering. A page at /tools/transit-time-estimator/<slug> is
// rendered the first time someone visits it and then cached as static HTML
// (ISR). Invalid slugs 404.
//
// A lane has two endpoints joined by `-to-`. Each endpoint is either:
//   • a 2‑letter ISO country code        — e.g. `us`            (country centroid)
//   • a `<city>-<cc>` slug               — e.g. `mumbai-in`     (geocoded city)
// so the same route segment serves country pairs (`us-to-in`), city pairs
// (`mumbai-in-to-delhi-in`) and mixed pairs (`mumbai-in-to-gb`). Resolution of
// city endpoints to coordinates happens server‑side in laneResolve.ts.

import { COUNTRY_BY_CODE } from '@/features/tools/data/countries'

export interface TransitRoute {
  /** Origin ISO country code, e.g. "US". */
  from: string
  /** Destination ISO country code, e.g. "IN". */
  to: string
  /** URL slug, e.g. "us-to-in". */
  slug: string
}

const SEP = '-to-'

/** Build a country‑pair slug, e.g. routeSlug('US', 'IN') -> 'us-to-in'. */
export function routeSlug(from: string, to: string): string {
  return `${from}${SEP}${to}`.toLowerCase()
}

/** Lowercase, dash‑separated slug fragment (e.g. "Mumbai" -> "mumbai"). */
export function slugify(value: string): string {
  return value
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

/** Build a city endpoint slug, e.g. citySlug('Mumbai', 'IN') -> 'mumbai-in'. */
export function citySlug(cityName: string, countryCode: string): string {
  return `${slugify(cityName)}-${countryCode.toLowerCase()}`
}

export type LaneEndpointSlug =
  | { kind: 'country'; code: string }
  | { kind: 'city'; city: string; code: string }

/** Validate a single endpoint slug fragment (no network). */
function parseEndpoint(fragment: string): LaneEndpointSlug | null {
  const f = fragment.toLowerCase()
  if (f.length === 2 && COUNTRY_BY_CODE.has(f.toUpperCase())) {
    return { kind: 'country', code: f.toUpperCase() }
  }
  const m = f.match(/^(.+)-([a-z]{2})$/)
  if (m && COUNTRY_BY_CODE.has(m[2].toUpperCase())) {
    return { kind: 'city', city: m[1], code: m[2].toUpperCase() }
  }
  return null
}

/**
 * Parse a full lane slug into its two endpoints. Tries each `-to-` split
 * position and returns the first where both sides are valid endpoints, so city
 * names that happen to contain "to" don't break the split. Null if unparseable.
 */
export function parseTransitSlug(
  slug: string,
): { from: LaneEndpointSlug; to: LaneEndpointSlug } | null {
  const lower = slug.toLowerCase()
  let idx = lower.indexOf(SEP)
  while (idx !== -1) {
    const from = parseEndpoint(lower.slice(0, idx))
    const to = parseEndpoint(lower.slice(idx + SEP.length))
    if (from && to) return { from, to }
    idx = lower.indexOf(SEP, idx + 1)
  }
  return null
}

export interface RelatedRouteGroup {
  title: string
  routes: TransitRoute[]
}

// Major shipping nations — used only to suggest recognisable related lanes for
// internal linking. These are link suggestions, not a pre‑generated route set;
// each suggested lane is itself generated on demand when followed.
const MAJOR_COUNTRIES = [
  'US', 'CN', 'IN', 'GB', 'DE', 'FR', 'CA', 'AU',
  'JP', 'BR', 'AE', 'SG', 'NL', 'IT', 'ES', 'MX',
] as const

/**
 * Internal‑linking suggestions for a lane page: the reverse lane, other
 * destinations from the same origin, and other origins to the same destination,
 * drawn from the major‑country set so the links are recognisable.
 */
export function relatedRoutes(from: string, to: string): RelatedRouteGroup[] {
  const fromName = COUNTRY_BY_CODE.get(from)?.name ?? from
  const toName = COUNTRY_BY_CODE.get(to)?.name ?? to

  const pool = MAJOR_COUNTRIES.filter(
    (c) => c !== from && c !== to && COUNTRY_BY_CODE.has(c),
  )

  const reverse: TransitRoute = { from: to, to: from, slug: routeSlug(to, from) }

  const sameOrigin = pool
    .slice(0, 6)
    .map((dest) => ({ from, to: dest, slug: routeSlug(from, dest) }))

  const sameDestination = pool
    .slice(0, 6)
    .map((origin) => ({ from: origin, to, slug: routeSlug(origin, to) }))

  return [
    { title: 'Going the other way', routes: [reverse] },
    { title: `More routes from ${fromName}`, routes: sameOrigin },
    { title: `Shipping to ${toName} from elsewhere`, routes: sameDestination },
  ]
}
