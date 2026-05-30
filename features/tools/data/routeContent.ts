// Build‑time content for a single transit lane (e.g. US -> IN).
//
// Everything here is pure and deterministic — it runs at build time from country
// centroids, with no network calls and no Date/random — so each lane page is
// fully static. The goal is to give every one of the 702 pages substantively
// unique copy (names, distance, three computed ranges, tailored FAQ) so they
// stand on their own for indexing rather than reading as a duplicate template.

import { COUNTRY_BY_CODE } from '@/features/tools/data/countries'
import {
  countryPoint,
  estimateTransitFromPoints,
  LANE_LABELS,
  SERVICE_LABELS,
  type ServiceTier,
  type TransitLane,
} from '@/features/tools/logic/transit'

export interface RouteTierEstimate {
  tier: ServiceTier
  label: string
  minDays: number
  maxDays: number
}

export interface RouteData {
  fromCode: string
  toCode: string
  fromName: string
  toName: string
  distanceKm: number
  lane: TransitLane
  laneLabel: string
  tiers: RouteTierEstimate[]
}

const TIER_ORDER: ServiceTier[] = ['express', 'standard', 'economy']

function formatDistance(km: number): string {
  if (km < 100) return `${Math.round(km)} km`
  return `${Math.round(km).toLocaleString('en-US')} km`
}

/** Compute distance, lane and the three service‑tier ranges for a lane. */
export function buildRouteData(from: string, to: string): RouteData | null {
  const origin = COUNTRY_BY_CODE.get(from)
  const dest = COUNTRY_BY_CODE.get(to)
  const a = countryPoint(from)
  const b = countryPoint(to)
  if (!origin || !dest || !a || !b) return null

  // Distance and lane are tier‑independent, so read them off one estimate.
  const base = estimateTransitFromPoints(a, b, 'standard')

  const tiers: RouteTierEstimate[] = TIER_ORDER.map((tier) => {
    const est = estimateTransitFromPoints(a, b, tier)
    return {
      tier,
      label: SERVICE_LABELS[tier],
      minDays: est.minDays,
      maxDays: est.maxDays,
    }
  })

  return {
    fromCode: from,
    toCode: to,
    fromName: origin.name,
    toName: dest.name,
    distanceKm: base.distanceKm,
    lane: base.lane,
    laneLabel: LANE_LABELS[base.lane],
    tiers,
  }
}

const LANE_BLURB: Record<TransitLane, string> = {
  local:
    'a short‑haul lane, so transit is dominated by handling and last‑mile rather than line‑haul time',
  regional:
    'a regional lane that usually moves by a single air or road leg with one customs clearance',
  intercontinental:
    'a long intercontinental lane where the air leg and customs clearance drive most of the transit time',
}

/** One‑to‑two sentence intro naming both countries, the distance and the lane. */
export function buildRouteIntro(data: RouteData): string {
  return (
    `A parcel from ${data.fromName} to ${data.toName} travels roughly ` +
    `${formatDistance(data.distanceKm)} — ${LANE_BLURB[data.lane]}. ` +
    `Below are typical business‑day windows by service level, estimated from ` +
    `that distance rather than a fixed lookup table.`
  )
}

export interface RouteFaqItem {
  question: string
  answer: string
}

function tierByName(data: RouteData, tier: ServiceTier): RouteTierEstimate {
  return data.tiers.find((t) => t.tier === tier) ?? data.tiers[0]
}

/** Pair‑specific FAQ — distinct copy and numbers for every lane. */
export function buildRouteFaq(data: RouteData): RouteFaqItem[] {
  const { fromName, toName } = data
  const standard = tierByName(data, 'standard')
  const express = tierByName(data, 'express')
  const economy = tierByName(data, 'economy')

  return [
    {
      question: `How long does shipping from ${fromName} to ${toName} take?`,
      answer:
        `A standard service typically runs ${standard.minDays}–${standard.maxDays} ` +
        `business days from ${fromName} to ${toName}. Express is faster and economy ` +
        `is slower — see the tiers above. These are planning estimates, not a ` +
        `guarantee from any specific carrier.`,
    },
    {
      question: `What's the fastest way to ship from ${fromName} to ${toName}?`,
      answer:
        `Express is the quickest option on this lane at about ` +
        `${express.minDays}–${express.maxDays} business days. It buys prioritised ` +
        `air freight and a faster customs lane, which matters most on long routes.`,
    },
    {
      question: `What's the cheapest way to ship from ${fromName} to ${toName}?`,
      answer:
        `Economy is the lowest‑cost tier, typically ${economy.minDays}–` +
        `${economy.maxDays} business days. It consolidates freight and often uses ` +
        `ground or sea on the long leg, so plan against the upper end of the range.`,
    },
    {
      question: `Do parcels from ${fromName} to ${toName} go through customs?`,
      answer:
        `Yes — any cross‑border parcel clears customs in ${toName}. Most shipments ` +
        `clear within 24–48 hours, but a flag for duty assessment or inspection can ` +
        `add several days beyond the estimated window.`,
    },
    {
      question: `How far is it from ${fromName} to ${toName}?`,
      answer:
        `The great‑circle distance between ${fromName} and ${toName} is about ` +
        `${formatDistance(data.distanceKm)}, which puts this route in the ` +
        `${data.laneLabel.toLowerCase()} band.`,
    },
  ]
}

export { formatDistance }
