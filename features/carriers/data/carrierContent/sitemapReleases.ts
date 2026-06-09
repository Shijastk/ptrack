// Hand-maintained — controls how carrier pages are drip-fed into the sitemap.
//
// Every carrier page renders regardless of what is listed here; this file only
// controls which carrier URLs are advertised in /carriers/sitemap.xml. We
// release carriers in batches so search engines aren't hit with a flood of new
// URLs at once (which can slow or hurt indexing).
//
// To release more carriers: uncomment / extend the next batch below using slugs
// from CARRIER_CONTENT_SLUGS, then deploy. Anything not listed here stays out of
// the sitemap until you're ready.

export const CARRIER_SITEMAP_BATCHES: readonly (readonly string[])[] = [
  // Batch 1 — top 15 trending carriers only (focused release for now). Covers
  // the highest-volume western, Indian, Chinese and APAC carriers. Add more by
  // moving slugs up from the "later" list below and re-deploying.
  [
    'fedex',
    'ups',
    'dhl',
    'usps',
    'royal-mail',
    'canada-post',
    'australia-post',
    'india-post',
    'delhivery',
    'bluedart',
    'china-post',
    'sf-express',
    'cainiao',
    'japan-post',
    'aramex',
  ],

  // Batch 2 — second wave of high-volume carriers (released 2026-06-08). Adds
  // the major European posts/couriers, the big Indian/APAC players and the US
  // regional carriers. Drip-fed after Batch 1 had time to be crawled, so Google
  // sees a steady stream of new URLs rather than a flood all at once.
  [
    'deutsche-post',
    'la-poste',
    'correos',
    'poste-italiane',
    'postnl',
    'swiss-post',
    'dpd',
    'gls',
    'hermes',
    'tnt',
    'dtdc',
    'ecom-express',
    'korea-post',
    'singpost',
    'yamato',
    'purolator',
    'ontrac',
    'lasership',
    'xpressbees',
    'jt-express',
  ],

  // Later — remaining content carriers, held back until we want a wider release.
  // Uncomment slugs here (or add new batches) when ready, then deploy.
  // [
  //   'an-post', 'austria-post', 'bpost', 'correios', 'correo-argentino',
  //   'courierpost', 'egypt-post', 'ekart', 'estafeta', 'fastway',
  //   'grab-express', 'inpost', 'israel-post', 'jumia-logistics', 'lbc-express',
  //   'ninja-van', 'omniva', 'pos-malaysia', 'seur', 'shadowfax', 'smsa',
  //   'startrack', 'sto', 'thailand-post', 'viettel-post', 'yodel', 'yto',
  // ],
]

// Stable release date per batch (index-aligned with CARRIER_SITEMAP_BATCHES).
// Used as the sitemap <lastmod> for each carrier so the value reflects a real
// content event — the day the page was released — rather than `new Date()` on
// every build. Google only trusts lastmod when it's "consistently and verifiably
// accurate", and ignores it (or worse, the whole signal) when it's auto-bumped.
const BATCH_RELEASE_DATES: readonly string[] = [
  '2026-05-15', // Batch 1
  '2026-06-08', // Batch 2
]

const RELEASE_DATE_BY_SLUG: ReadonlyMap<string, string> = new Map(
  CARRIER_SITEMAP_BATCHES.flatMap((batch, index) =>
    batch.map(
      (slug) =>
        [slug, BATCH_RELEASE_DATES[index] ?? BATCH_RELEASE_DATES[0]] as const,
    ),
  ),
)

/** Real release date for a carrier slug, for use as the sitemap <lastmod>. */
export function carrierReleaseDate(slug: string): string | undefined {
  return RELEASE_DATE_BY_SLUG.get(slug)
}

// Flattened set of every slug currently released to the sitemap, derived from
// CARRIER_SITEMAP_BATCHES. Used to filter which carriers are visible in the UI
// directory (see carrierSource.ts → VISIBLE_CARRIERS).
export const RELEASED_CARRIER_SLUGS: ReadonlySet<string> = new Set(
  CARRIER_SITEMAP_BATCHES.flat(),
)
