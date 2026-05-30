import type { MetadataRoute } from 'next'
import { buildSitemapEntry, sitemapWithLimitGuard } from '@/lib/seo/sitemap'
import { CARRIER_CONTENT_SLUGS } from '@/features/carriers/data/carrierContent'
import { CARRIER_SITEMAP_BATCHES } from '@/features/carriers/data/carrierContent/sitemapReleases'

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()

  // Carriers are drip-fed into the sitemap in batches (see sitemapReleases.ts)
  // so search engines aren't hit with all the URLs at once. We still guard
  // against listing a carrier that has no reviewed, indexable content, and
  // de-duplicate in case a slug appears in more than one batch.
  const released = new Set(
    CARRIER_SITEMAP_BATCHES.flat().filter((slug) =>
      CARRIER_CONTENT_SLUGS.has(slug),
    ),
  )

  return sitemapWithLimitGuard(
    'carriers',
    Array.from(released).map((slug) =>
      buildSitemapEntry(`/carriers/${slug}`, {
        lastModified: now,
        changeFrequency: 'monthly',
        priority: 0.7,
      }),
    ),
  )
}
