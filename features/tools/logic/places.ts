// Worldwide place search for the transit-time tool.
//
// Backed by Photon (https://photon.komoot.io) — a free, no-key, CORS-enabled
// geocoder built for type-ahead. It resolves any city / address / landmark to a
// coordinate so the estimator can compute a distance-based transit time for an
// arbitrary worldwide origin and destination (not just our country list).
//
// Photon is the only network dependency of the live widget; the transit estimate
// itself is computed locally from the returned coordinates (there is no free API
// that returns real carrier transit times).

import type { Point } from '@/features/tools/logic/transit'

export interface PlaceResult {
  /** Stable key for React lists. */
  id: string
  /** Human label, e.g. "Mumbai, Maharashtra, India". */
  label: string
  lat: number
  lng: number
  /** ISO-3166 alpha-2, uppercased, e.g. "IN" — present for most results. */
  countryCode?: string
}

const PHOTON_URL = 'https://photon.komoot.io/api/'

interface PhotonProps {
  name?: string
  street?: string
  city?: string
  district?: string
  county?: string
  state?: string
  country?: string
  countrycode?: string
  postcode?: string
  osm_id?: number
  osm_value?: string
}

interface PhotonFeature {
  geometry?: { coordinates?: [number, number] }
  properties?: PhotonProps
}

/** Build a concise, de-duplicated label from Photon's address parts. */
function buildLabel(p: PhotonProps): string {
  const parts = [
    p.name,
    p.city && p.city !== p.name ? p.city : undefined,
    p.state && p.state !== p.name && p.state !== p.city ? p.state : undefined,
    p.country,
  ].filter(Boolean) as string[]
  // Drop adjacent duplicates (e.g. "Singapore, Singapore").
  return parts.filter((part, i) => part !== parts[i - 1]).join(', ')
}

/**
 * Search worldwide places. Returns up to `limit` results, or [] on any failure
 * or empty query (so the caller can simply render whatever comes back).
 */
export async function searchPlaces(
  query: string,
  signal?: AbortSignal,
  limit = 6,
): Promise<PlaceResult[]> {
  const q = query.trim()
  if (q.length < 2) return []
  try {
    const url = new URL(PHOTON_URL)
    url.searchParams.set('q', q)
    url.searchParams.set('limit', String(limit))
    const res = await fetch(url.toString(), {
      signal,
      headers: { Accept: 'application/json' },
    })
    if (!res.ok) return []
    const data = (await res.json()) as { features?: PhotonFeature[] }
    const seen = new Set<string>()
    const out: PlaceResult[] = []
    for (const f of data.features ?? []) {
      const coords = f.geometry?.coordinates
      const props = f.properties
      if (!coords || !props) continue
      const [lng, lat] = coords
      if (!Number.isFinite(lat) || !Number.isFinite(lng)) continue
      const label = buildLabel(props)
      if (!label || seen.has(label)) continue
      seen.add(label)
      out.push({
        id: `${props.osm_id ?? label}-${lat.toFixed(3)}-${lng.toFixed(3)}`,
        label,
        lat,
        lng,
        countryCode: props.countrycode?.toUpperCase(),
      })
    }
    return out
  } catch {
    return []
  }
}

/** Convert a chosen place into the Point shape the transit estimator expects. */
export function placeToPoint(place: PlaceResult): Point {
  return { lat: place.lat, lng: place.lng, source: 'postcode', label: place.label }
}
