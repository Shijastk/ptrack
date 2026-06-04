// Server-side geocoder for the parcel route map. Tracking events only carry a
// location *string* (e.g. "Pune Hub"); this resolves one to a coordinate so the
// map can plot it. It reuses the same free Photon geocoder the transit tool
// uses (kept off the client to avoid CORS and to share a cache).
//
// Two precision problems are handled here:
//  1. Carrier scan strings carry noise ("Pune Hub", "Mumbai Etail Warehou") —
//     we strip logistics words before geocoding so the real place name resolves.
//  2. A bare place name is ambiguous worldwide ("Salem" → Oregon or Tamil Nadu),
//     so when the caller passes the shipment's country we *prefer* a result in
//     that country (and retry with the country appended), falling back to the
//     global top match only when there is no in-country hit.
import { searchPlaces } from '@/features/tools/logic/places'
import { COUNTRIES } from '@/features/tools/data/countries'

export const runtime = 'nodejs'

type Point = { lat: number; lng: number; label: string; countryCode?: string }

// Per-instance memo so a parcel with repeated scan locations (or a re-opened
// page) doesn't re-hit Photon. Keyed by query + country hint. Capped.
const cache = new Map<string, Point | null>()
const CACHE_MAX = 500

const COUNTRY_BY_NAME = new Map(COUNTRIES.map((c) => [c.name.toLowerCase(), c]))
const COUNTRY_BY_CODE = new Map(COUNTRIES.map((c) => [c.code, c]))

type Country = (typeof COUNTRIES)[number]

// Logistics words that pollute a place name. Stripped before geocoding.
const NOISE = new Set([
  'hub', 'warehouse', 'warehous', 'warehou', 'etail', 'ecom', 'ecommerce',
  'dc', 'fc', 'sortation', 'sorting', 'sort', 'facility', 'depot', 'gateway',
  'terminal', 'processing', 'center', 'centre',
])

/** Drop logistics noise tokens so "Mumbai Etail Warehou" → "Mumbai". */
function cleanPlace(query: string): string {
  const kept = query
    .trim()
    .split(/\s+/)
    .filter((t) => {
      const norm = t.replace(/[^a-z0-9]/gi, '').toLowerCase()
      return norm.length > 0 && !NOISE.has(norm)
    })
  const cleaned = kept.join(' ').trim()
  return cleaned.length >= 2 ? cleaned : query.trim()
}

/** Resolve a country hint that may be a name ("India") or an ISO code ("IN"). */
function resolveCountry(hint: string | null): Country | null {
  const h = hint?.trim()
  if (!h) return null
  if (h.length === 2) return COUNTRY_BY_CODE.get(h.toUpperCase()) ?? null
  return COUNTRY_BY_NAME.get(h.toLowerCase()) ?? null
}

function countryFallback(query: string, hint: Country | null): Point | null {
  if (hint) return { lat: hint.lat, lng: hint.lng, label: hint.name, countryCode: hint.code }
  const tail = query.split(',').pop()?.trim().toLowerCase() ?? ''
  const country =
    COUNTRY_BY_NAME.get(tail) ?? COUNTRY_BY_NAME.get(query.trim().toLowerCase())
  return country
    ? { lat: country.lat, lng: country.lng, label: country.name, countryCode: country.code }
    : null
}

async function resolve(query: string, countryHint: string | null): Promise<Point | null> {
  const country = resolveCountry(countryHint)
  const key = `${query}::${country?.code ?? ''}`
  if (cache.has(key)) return cache.get(key) ?? null

  const cleaned = cleanPlace(query)
  const results = await searchPlaces(cleaned, undefined, 6)
  let hit =
    (country && results.find((r) => r.countryCode === country.code)) || null

  // No in-country match? Re-query with the country appended ("Verna India"),
  // which surfaces the local place even when it's outranked globally.
  if (!hit && country) {
    const biased = await searchPlaces(`${cleaned} ${country.name}`, undefined, 6)
    hit = biased.find((r) => r.countryCode === country.code) || null
  }
  if (!hit) hit = results[0] || null

  const point: Point | null = hit
    ? { lat: hit.lat, lng: hit.lng, label: hit.label, countryCode: hit.countryCode }
    : countryFallback(cleaned, country)

  if (cache.size >= CACHE_MAX) cache.clear()
  cache.set(key, point)
  return point
}

export async function GET(request: Request) {
  const params = new URL(request.url).searchParams
  const query = params.get('q')?.trim() ?? ''
  const country = params.get('country')
  if (query.length < 2) {
    return Response.json({ point: null })
  }
  const point = await resolve(query, country)
  return Response.json(
    { point },
    {
      headers: {
        // Coordinates for a place name never change — cache hard.
        'Cache-Control':
          'public, max-age=86400, s-maxage=604800, stale-while-revalidate=2592000',
      },
    },
  )
}
