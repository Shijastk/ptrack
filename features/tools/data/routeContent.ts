// Dynamic content for a single transit lane, built on demand from resolved
// endpoints (country centroids or geocoded cities — see laneResolve.ts).
//
// The estimate (distance, lane band, three tier ranges) is computed from the
// endpoint coordinates — great-circle distance + a per-tier speed heuristic.
// On top of it we add genuinely data-derived context (domestic vs cross-border,
// region relationship, hemisphere, the modal split that dominates transit at
// this distance, and destination customs context for cross-border lanes).
//
// Everything is always presented as an estimate, not a carrier quote.

import {
  estimateTransitFromPoints,
  LANE_LABELS,
  SERVICE_LABELS,
  type ServiceTier,
  type TransitLane,
} from '@/features/tools/logic/transit'
import type { LaneEndpoint } from '@/features/tools/data/laneResolve'

export interface RouteTierEstimate {
  tier: ServiceTier
  label: string
  minDays: number
  maxDays: number
}

export interface RouteData {
  fromName: string
  toName: string
  fromCountryName: string
  toCountryName: string
  fromRegion: string
  toRegion: string
  /** Same country (a domestic lane — no customs). */
  sameCountry: boolean
  /** Same display region (e.g. both "Europe"). */
  sameRegion: boolean
  /** The lane crosses the equator (north↔south hemisphere). */
  crossesEquator: boolean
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

/** Compute distance, lane, derived geography and the three tier ranges. */
export function buildRouteDataFromPoints(
  from: LaneEndpoint,
  to: LaneEndpoint,
): RouteData {
  const base = estimateTransitFromPoints(from.point, to.point, 'standard')

  const tiers: RouteTierEstimate[] = TIER_ORDER.map((tier) => {
    const est = estimateTransitFromPoints(from.point, to.point, tier)
    return {
      tier,
      label: SERVICE_LABELS[tier],
      minDays: est.minDays,
      maxDays: est.maxDays,
    }
  })

  return {
    fromName: from.name,
    toName: to.name,
    fromCountryName: from.countryName,
    toCountryName: to.countryName,
    fromRegion: from.region,
    toRegion: to.region,
    sameCountry: from.countryCode === to.countryCode,
    sameRegion: from.region === to.region,
    crossesEquator: from.point.lat >= 0 !== to.point.lat >= 0,
    distanceKm: base.distanceKm,
    lane: base.lane,
    laneLabel: LANE_LABELS[base.lane],
    tiers,
  }
}

const LANE_BLURB: Record<TransitLane, string> = {
  local:
    'a short‑haul lane, so transit is dominated by pickup, sortation and last‑mile ' +
    'delivery rather than line‑haul time',
  regional:
    'a regional lane that usually moves on a single air or road leg',
  intercontinental:
    'a long lane where the air leg and (for cross‑border parcels) customs clearance ' +
    'drive most of the transit time',
}

/** One‑to‑two sentence intro, varied by domestic/cross‑border and geography. */
export function buildRouteIntro(data: RouteData): string {
  let geo: string
  if (data.sameCountry) {
    geo = `This is a domestic lane within ${data.fromCountryName}`
  } else if (data.sameRegion) {
    geo = `Both ${data.fromCountryName} and ${data.toCountryName} sit within ${data.fromRegion}, so this is a within‑region move`
  } else {
    geo = `${data.fromCountryName} (${data.fromRegion}) and ${data.toCountryName} (${data.toRegion}) are in different regions`
  }
  const equator = data.crossesEquator
    ? ', and the lane crosses the equator between hemispheres'
    : ''

  return (
    `A parcel from ${data.fromName} to ${data.toName} covers roughly ` +
    `${formatDistance(data.distanceKm)}. ${geo}${equator} — ${LANE_BLURB[data.lane]}. ` +
    `The windows below are planning estimates by service level, derived from that ` +
    `distance rather than any single carrier's published schedule.`
  )
}

const MODAL_SPLIT: Record<TransitLane, string> = {
  local:
    'At this distance the parcel almost never flies: it is collected, sorted at a ' +
    'regional depot and handed to last‑mile delivery. Cut‑off times, weekends and ' +
    'address accuracy move the date far more than distance does.',
  regional:
    'Lanes this length typically run on one leg — a short‑haul flight or a line‑haul ' +
    'truck. The depot hand‑offs at each end, not the leg itself, are where most of ' +
    'the variance comes from.',
  intercontinental:
    'A lane this long is an air movement: pickup, export sortation, a long‑haul ' +
    'flight (often with a hub transfer), then delivery at the destination. Each ' +
    'hand‑off adds buffer on top of the flight time.',
}

export interface RouteSection {
  heading: string
  body: string
}

/** Editorial sections rendered below the estimate — derived from the lane. */
export function buildRouteSections(data: RouteData): RouteSection[] {
  const sections: RouteSection[] = [
    {
      heading: `What drives the ${data.fromName} → ${data.toName} transit time`,
      body: MODAL_SPLIT[data.lane],
    },
  ]

  if (data.sameCountry) {
    sections.push({
      heading: `Domestic delivery within ${data.fromCountryName}`,
      body:
        `This is a domestic shipment, so there is no customs clearance. Transit is ` +
        `pickup, line‑haul between hubs and last‑mile delivery — service level and ` +
        `the origin/destination depots drive the date more than raw distance.`,
    })
  } else {
    sections.push({
      heading: `Customs and clearance entering ${data.toCountryName}`,
      body:
        `Every parcel entering ${data.toCountryName} is presented to customs. ` +
        `Low‑value items often clear automatically, but anything above the local ` +
        `de‑minimis threshold can be held for duty or tax assessment — budget a day ` +
        `or two beyond the estimate for clearance, and more if documentation is queried.`,
    })
  }

  return sections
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

  const customsAnswer = data.sameCountry
    ? `No — this is a domestic shipment within ${data.toCountryName}, so it does not ` +
      `clear customs. Delays come from depot hand‑offs and last‑mile, not borders.`
    : `Yes — any cross‑border parcel clears customs in ${data.toCountryName}. Most ` +
      `clear within 24–48 hours, but a flag for duty assessment or inspection can add ` +
      `several days beyond the estimated window.`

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
        `handling and the fastest available leg, which matters most on long routes.`,
    },
    {
      question: `What's the cheapest way to ship from ${fromName} to ${toName}?`,
      answer:
        `Economy is the lowest‑cost tier, typically ${economy.minDays}–` +
        `${economy.maxDays} business days. It consolidates freight and often uses ` +
        `ground on the long leg, so plan against the upper end of the range.`,
    },
    {
      question: `Do parcels from ${fromName} to ${toName} go through customs?`,
      answer: customsAnswer,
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
