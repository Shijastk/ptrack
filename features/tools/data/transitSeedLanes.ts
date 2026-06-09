// Curated SEED lanes for the transit sitemap — the "always advertised" tier.
//
// The transit lane pages are generated on demand (no 37k pre-generated pages).
// To keep them discoverable, the sitemap has two tiers:
//   1. this curated SEED — a bounded, hand-maintained set of high-value lanes we
//      proactively advertise (major country pairs + marquee city corridors);
//   2. a GENERATED tier (added once a datastore is chosen) that records lanes as
//      they are actually visited and emits them via generateSitemaps.
//
// City corridors here use the geocoder's canonical city names so the sitemap URL
// matches each page's canonical slug (see laneCanonicalSlug in laneResolve.ts).

import { routeSlug } from '@/features/tools/data/routes'

// Major shipping nations — every ordered pair is a stable, high-demand lane and
// resolves with no geocoding (country centroids), so slug === canonical always.
const SEED_COUNTRIES = [
  'US', 'CN', 'IN', 'GB', 'DE', 'FR', 'CA',
  'AU', 'JP', 'BR', 'AE', 'SG', 'NL', 'IT',
] as const

const countryLanes: string[] = SEED_COUNTRIES.flatMap((a) =>
  SEED_COUNTRIES.filter((b) => b !== a).map((b) => routeSlug(a, b)),
)

// Marquee city corridors (canonical Photon/OSM names). The long tail of city
// pairs is handled by the generated tier, not enumerated here.
const cityCorridors: string[] = [
  'mumbai-in-to-new-delhi-in',
  'new-delhi-in-to-mumbai-in',
  'bengaluru-in-to-mumbai-in',
  'chennai-in-to-new-delhi-in',
  'kolkata-in-to-mumbai-in',
  'new-york-us-to-los-angeles-us',
  'los-angeles-us-to-new-york-us',
  'london-gb-to-manchester-gb',
  'dubai-ae-to-mumbai-in',
  'singapore-sg-to-mumbai-in',
]

/** All proactively-advertised transit lanes (country pairs + city corridors). */
export const TRANSIT_SEED_LANES: string[] = [...countryLanes, ...cityCorridors]
