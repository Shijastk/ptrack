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

  // Later — remaining content carriers, held back until we want a wider release.
  // Uncomment slugs here (or add new batches) when ready, then deploy.
  // [
  //   'deutsche-post', 'la-poste', 'correos', 'poste-italiane', 'postnl',
  //   'swiss-post', 'dpd', 'gls', 'hermes', 'tnt', 'dtdc', 'ecom-express',
  //   'korea-post', 'singpost', 'yamato', 'an-post', 'austria-post', 'bpost',
  //   'correios', 'correo-argentino', 'courierpost', 'egypt-post', 'ekart',
  //   'estafeta', 'fastway', 'grab-express', 'inpost', 'israel-post',
  //   'jt-express', 'jumia-logistics', 'lasership', 'lbc-express', 'ninja-van',
  //   'omniva', 'ontrac', 'pos-malaysia', 'purolator', 'seur', 'shadowfax',
  //   'smsa', 'startrack', 'sto', 'thailand-post', 'viettel-post', 'xpressbees',
  //   'yodel', 'yto',
  // ],
]

// Flattened set of every slug currently released to the sitemap, derived from
// CARRIER_SITEMAP_BATCHES. Used to filter which carriers are visible in the UI
// directory (see carrierSource.ts → VISIBLE_CARRIERS).
export const RELEASED_CARRIER_SLUGS: ReadonlySet<string> = new Set(
  CARRIER_SITEMAP_BATCHES.flat(),
)
