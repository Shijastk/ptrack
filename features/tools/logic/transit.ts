import { COUNTRY_BY_CODE } from '@/features/tools/data/countries'

export type ServiceTier = 'economy' | 'standard' | 'express'

export type TransitLane = 'local' | 'regional' | 'intercontinental'

export interface Point {
  lat: number
  lng: number
  /** Where this coord came from — shown to the user. */
  source: 'country' | 'postcode'
  /** Resolved label (e.g. "10001, New York"). */
  label?: string
}

export interface TransitEstimate {
  minDays: number
  maxDays: number
  lane: TransitLane
  /** Great-circle distance in km between the two points. */
  distanceKm: number
}

export const SERVICE_LABELS: Record<ServiceTier, string> = {
  economy: 'Economy',
  standard: 'Standard',
  express: 'Express',
}

export const LANE_LABELS: Record<TransitLane, string> = {
  local: 'Local / domestic',
  regional: 'Regional',
  intercontinental: 'Intercontinental',
}

/* -------------------------------------------------------------------------- */
/*  Geometry                                                                  */
/* -------------------------------------------------------------------------- */

const EARTH_RADIUS_KM = 6371

export function haversineKm(a: Point, b: Point): number {
  const toRad = (d: number) => (d * Math.PI) / 180
  const dLat = toRad(b.lat - a.lat)
  const dLng = toRad(b.lng - a.lng)
  const lat1 = toRad(a.lat)
  const lat2 = toRad(b.lat)
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) ** 2
  return 2 * EARTH_RADIUS_KM * Math.asin(Math.min(1, Math.sqrt(h)))
}

function laneForDistance(km: number): TransitLane {
  if (km < 800) return 'local'
  if (km < 4000) return 'regional'
  return 'intercontinental'
}

/* -------------------------------------------------------------------------- */
/*  Tier curve                                                                */
/*                                                                            */
/*  base days = distance / kmPerDay + handlingDays                            */
/*  shown range = [base * lo, base * hi], clamped to a minimum                */
/*                                                                            */
/*  kmPerDay is an effective "carriage + handoff" speed, not flight speed.    */
/* -------------------------------------------------------------------------- */

interface TierCurve {
  kmPerDay: number
  handlingDays: number
  lo: number
  hi: number
  minDays: number
}

const TIER_CURVE: Record<ServiceTier, TierCurve> = {
  economy:  { kmPerDay:  800, handlingDays: 4, lo: 0.85, hi: 1.5, minDays: 4 },
  standard: { kmPerDay: 1800, handlingDays: 2, lo: 0.8,  hi: 1.4, minDays: 2 },
  express:  { kmPerDay: 4000, handlingDays: 1, lo: 0.75, hi: 1.2, minDays: 1 },
}

export function estimateTransitFromPoints(
  from: Point,
  to: Point,
  service: ServiceTier,
): TransitEstimate {
  const distanceKm = haversineKm(from, to)
  const curve = TIER_CURVE[service]
  const base = distanceKm / curve.kmPerDay + curve.handlingDays
  const minDays = Math.max(curve.minDays, Math.round(base * curve.lo))
  const maxDays = Math.max(minDays + 1, Math.round(base * curve.hi))
  return {
    distanceKm,
    minDays,
    maxDays,
    lane: laneForDistance(distanceKm),
  }
}

/** Build a Point from a country code using its centroid. */
export function countryPoint(code: string): Point | null {
  const c = COUNTRY_BY_CODE.get(code)
  if (!c) return null
  return { lat: c.lat, lng: c.lng, source: 'country', label: c.name }
}

/* -------------------------------------------------------------------------- */
/*  Free postcode geocoding                                                   */
/*                                                                            */
/*  Two-tier lookup so we get good worldwide coverage from free, no-key APIs: */
/*    1. Zippopotam.us — fast, exact, but limited country coverage            */
/*    2. Nominatim (OpenStreetMap) — full global coverage, slower             */
/*                                                                            */
/*  Returns null on any failure so callers fall back to the country centroid. */
/* -------------------------------------------------------------------------- */

interface ZippoResponse {
  'post code'?: string
  country?: string
  places?: Array<{
    'place name'?: string
    state?: string
    latitude?: string
    longitude?: string
  }>
}

interface NominatimHit {
  lat?: string
  lon?: string
  display_name?: string
  address?: {
    city?: string
    town?: string
    village?: string
    state?: string
    postcode?: string
  }
}

const ZIPPO_BASE = 'https://api.zippopotam.us'
const NOMINATIM_BASE = 'https://nominatim.openstreetmap.org'

async function tryZippopotam(
  cc: string,
  pc: string,
  signal?: AbortSignal,
): Promise<Point | null> {
  try {
    const res = await fetch(`${ZIPPO_BASE}/${cc}/${pc}`, { signal })
    if (!res.ok) return null
    const data = (await res.json()) as ZippoResponse
    const place = data.places?.[0]
    if (!place?.latitude || !place?.longitude) return null
    const lat = parseFloat(place.latitude)
    const lng = parseFloat(place.longitude)
    if (!Number.isFinite(lat) || !Number.isFinite(lng)) return null
    const label = [data['post code'], place['place name']]
      .filter(Boolean)
      .join(', ')
    return { lat, lng, source: 'postcode', label }
  } catch {
    return null
  }
}

async function tryNominatim(
  cc: string,
  pc: string,
  signal?: AbortSignal,
): Promise<Point | null> {
  try {
    const url = new URL(`${NOMINATIM_BASE}/search`)
    url.searchParams.set('postalcode', pc)
    url.searchParams.set('country', cc)
    url.searchParams.set('format', 'json')
    url.searchParams.set('addressdetails', '1')
    url.searchParams.set('limit', '1')
    const res = await fetch(url.toString(), {
      signal,
      headers: { Accept: 'application/json' },
    })
    if (!res.ok) return null
    const hits = (await res.json()) as NominatimHit[]
    const hit = hits?.[0]
    if (!hit?.lat || !hit?.lon) return null
    const lat = parseFloat(hit.lat)
    const lng = parseFloat(hit.lon)
    if (!Number.isFinite(lat) || !Number.isFinite(lng)) return null
    const placeName =
      hit.address?.city ??
      hit.address?.town ??
      hit.address?.village ??
      hit.address?.state ??
      hit.display_name?.split(',')[0]
    const label = [hit.address?.postcode ?? pc, placeName]
      .filter(Boolean)
      .join(', ')
    return { lat, lng, source: 'postcode', label }
  } catch {
    return null
  }
}

export async function geocodePostcode(
  countryCode: string,
  postcode: string,
  signal?: AbortSignal,
): Promise<Point | null> {
  const cc = countryCode.trim().toLowerCase()
  const pc = postcode.trim()
  if (!cc || !pc) return null
  // Zippopotam first — exact, instant when supported.
  const zippo = await tryZippopotam(cc, encodeURIComponent(pc), signal)
  if (zippo) return zippo
  if (signal?.aborted) return null
  // Fallback: Nominatim covers everywhere Zippopotam doesn't (full India,
  // China, South-east Asia, Middle East).
  return tryNominatim(cc, pc, signal)
}
