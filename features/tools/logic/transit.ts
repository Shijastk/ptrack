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
