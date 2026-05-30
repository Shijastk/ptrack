// Lane registry for the per‑country‑pair transit‑time pages.
//
// Every ordered pair of COUNTRIES (from !== to) is a valid page at
// /tools/transit-time-estimator/<slug>, e.g. `us-to-in`. Slugs use lowercase ISO
// country codes joined by `-to-`. Codes are two letters with no dashes, so the
// `-to-` split is unambiguous.
//
// The full set is ~195 countries -> ~37,830 lanes. We do NOT prerender all of
// them at build time; POPULAR_ROUTES is the curated subset that is statically
// generated up front, and the long tail is rendered on first request and cached
// (still static HTML). Every valid lane is listed in the sitemap and indexable.

import { COUNTRIES, COUNTRY_BY_CODE } from '@/features/tools/data/countries'

export interface TransitRoute {
  /** Origin ISO country code, e.g. "US". */
  from: string
  /** Destination ISO country code, e.g. "IN". */
  to: string
  /** URL slug, e.g. "us-to-in". */
  slug: string
}

const SEP = '-to-'

/** Build the URL slug for a lane, e.g. routeSlug('US', 'IN') -> 'us-to-in'. */
export function routeSlug(from: string, to: string): string {
  return `${from}${SEP}${to}`.toLowerCase()
}

/**
 * Parse a lane slug back into validated country codes, or null if the slug is
 * malformed, references an unknown country, or has the same origin/destination.
 */
export function parseRouteSlug(
  slug: string,
): { from: string; to: string } | null {
  const parts = slug.toLowerCase().split(SEP)
  if (parts.length !== 2) return null
  const from = parts[0].toUpperCase()
  const to = parts[1].toUpperCase()
  if (from === to) return null
  if (!COUNTRY_BY_CODE.has(from) || !COUNTRY_BY_CODE.has(to)) return null
  return { from, to }
}

/** Every ordered country pair (from !== to). ~37,830 lanes. */
export const ALL_ROUTES: TransitRoute[] = COUNTRIES.flatMap((origin) =>
  COUNTRIES.filter((dest) => dest.code !== origin.code).map((dest) => ({
    from: origin.code,
    to: dest.code,
    slug: routeSlug(origin.code, dest.code),
  })),
)

// Major shipping nations — the lanes between these are prerendered at build time
// (others render on demand and cache). Codes are filtered against the live list
// so a code missing from the dataset is simply skipped.
const POPULAR_CODES = [
  'US', 'CN', 'IN', 'GB', 'DE', 'FR', 'IT', 'ES', 'NL', 'SE',
  'PL', 'CA', 'MX', 'BR', 'AR', 'AU', 'NZ', 'JP', 'KR', 'SG',
  'TH', 'MY', 'ID', 'VN', 'PH', 'AE', 'SA', 'ZA', 'EG', 'TR',
  'CH', 'BE', 'AT', 'IE', 'PT', 'NO', 'DK', 'FI', 'GR', 'IL',
] as const

export const POPULAR_COUNTRIES: string[] = POPULAR_CODES.filter((code) =>
  COUNTRY_BY_CODE.has(code),
)

/** Ordered pairs among the popular countries — prerendered at build time. */
export const POPULAR_ROUTES: TransitRoute[] = POPULAR_COUNTRIES.flatMap((from) =>
  POPULAR_COUNTRIES.filter((to) => to !== from).map((to) => ({
    from,
    to,
    slug: routeSlug(from, to),
  })),
)

export interface RelatedRouteGroup {
  title: string
  routes: TransitRoute[]
}

/**
 * Internal‑linking suggestions for a lane page: the reverse lane, other
 * destinations from the same origin, and other origins to the same destination.
 * Suggestions are drawn from the popular set so the links are recognisable.
 */
export function relatedRoutes(from: string, to: string): RelatedRouteGroup[] {
  const fromName = COUNTRY_BY_CODE.get(from)?.name ?? from
  const toName = COUNTRY_BY_CODE.get(to)?.name ?? to

  const pool = POPULAR_COUNTRIES.filter((c) => c !== from && c !== to)

  const reverse: TransitRoute = {
    from: to,
    to: from,
    slug: routeSlug(to, from),
  }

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
