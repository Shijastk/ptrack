// Rough cross-border parcel cost estimate.
//
// There is no public, universal rate card — every carrier prices differently and
// contract rates vary widely. This produces a believable BUDGETING range, not a
// quote, from three inputs: the great-circle distance between the two countries
// (which sets the zone), the parcel weight, and the service speed. The shape of
// the model — a base handling fee plus a per-kg rate, scaled by zone and speed —
// mirrors how real carriers build a published rate, so the numbers move the way
// a real quote would. Always confirm the actual price with the carrier.

import { COUNTRIES, COUNTRY_BY_CODE } from '@/features/tools/data/countries'
import { haversineKm, type ServiceTier } from '@/features/tools/logic/transit'

export type CostZone = 'local' | 'regional' | 'intercontinental'

export const COST_ZONE_LABELS: Record<CostZone, string> = {
  local: 'Domestic / neighbouring',
  regional: 'Regional',
  intercontinental: 'Intercontinental',
}

export interface ShippingCostEstimate {
  /** Lower bound of the estimate, USD. */
  low: number
  /** Mid-point, USD. */
  mid: number
  /** Upper bound, USD. */
  high: number
  distanceKm: number
  zone: CostZone
  /** Billable weight used (max of actual and volumetric), kg. */
  billableKg: number
}

/** Countries sorted by name for dropdowns. */
export const COST_COUNTRIES = [...COUNTRIES].sort((a, b) =>
  a.name.localeCompare(b.name),
)

function zoneForDistance(km: number): CostZone {
  if (km < 800) return 'local'
  if (km < 4000) return 'regional'
  return 'intercontinental'
}

interface ZoneRate {
  /** Fixed handling/base fee, USD. */
  base: number
  /** Marginal cost per billable kg, USD. */
  perKg: number
}

const ZONE_RATES: Record<CostZone, ZoneRate> = {
  local: { base: 6, perKg: 2.5 },
  regional: { base: 14, perKg: 8 },
  intercontinental: { base: 22, perKg: 14 },
}

const SERVICE_MULTIPLIER: Record<ServiceTier, number> = {
  economy: 0.8,
  standard: 1.0,
  express: 1.85,
}

const round = (n: number) => Math.round(n * 100) / 100

export interface ShippingCostInput {
  fromCode: string
  toCode: string
  /** Actual weight in kilograms. */
  weightKg: number
  service: ServiceTier
  /** Optional dimensions in cm for volumetric weight (L × W × H ÷ 5000). */
  dimsCm?: { l: number; w: number; h: number }
}

export function estimateShippingCost(
  input: ShippingCostInput,
): ShippingCostEstimate | null {
  const from = COUNTRY_BY_CODE.get(input.fromCode)
  const to = COUNTRY_BY_CODE.get(input.toCode)
  if (!from || !to) return null

  const actualKg = Number(input.weightKg)
  if (!Number.isFinite(actualKg) || actualKg <= 0) return null

  // Volumetric (dimensional) weight using the international 5000 cm³/kg divisor.
  let volumetricKg = 0
  if (input.dimsCm) {
    const { l, w, h } = input.dimsCm
    if (l > 0 && w > 0 && h > 0) volumetricKg = (l * w * h) / 5000
  }
  const billableKg = Math.max(actualKg, volumetricKg)

  const distanceKm =
    from.code === to.code
      ? 0
      : haversineKm(
          { lat: from.lat, lng: from.lng, source: 'country' },
          { lat: to.lat, lng: to.lng, source: 'country' },
        )

  const zone = zoneForDistance(distanceKm)
  const rate = ZONE_RATES[zone]
  const multiplier = SERVICE_MULTIPLIER[input.service]

  const mid = (rate.base + rate.perKg * billableKg) * multiplier

  return {
    low: round(mid * 0.85),
    mid: round(mid),
    high: round(mid * 1.25),
    distanceKm: Math.round(distanceKm),
    zone,
    billableKg: round(billableKg),
  }
}
