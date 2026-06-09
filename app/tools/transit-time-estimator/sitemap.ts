import type { MetadataRoute } from 'next'
import { buildSitemapEntry, sitemapWithLimitGuard } from '@/lib/seo/sitemap'
import { TRANSIT_SEED_LANES } from '@/features/tools/data/transitSeedLanes'

// Curated SEED tier of the transit sitemap: high-value country pairs + marquee
// city corridors we proactively advertise. The long tail of on-demand city pairs
// is discovered via the live estimator + internal links, and (once a datastore is
// wired) recorded into a paginated generated tier via generateSitemaps. Pages are
// deduped by canonical slug, so listing a near-variant here is harmless.
export default function sitemap(): MetadataRoute.Sitemap {
  return sitemapWithLimitGuard(
    'transit-time-estimator',
    TRANSIT_SEED_LANES.map((slug) =>
      buildSitemapEntry(`/tools/transit-time-estimator/${slug}`, {
        changeFrequency: 'monthly',
        priority: 0.6,
      }),
    ),
  )
}
