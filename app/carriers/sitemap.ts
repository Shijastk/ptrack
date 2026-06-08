import type { MetadataRoute } from 'next'
import { buildSitemapEntry, sitemapWithLimitGuard } from '@/lib/seo/sitemap'
import { CARRIER_CONTENT_SLUGS } from '@/features/carriers/data/carrierContent'
import {
  CARRIER_SITEMAP_BATCHES,
  carrierReleaseDate,
} from '@/features/carriers/data/carrierContent/sitemapReleases'
import { CARRIER_FORMAT_SLUGS } from '@/features/tools/data/carrierFormatLookup'

export default function sitemap(): MetadataRoute.Sitemap {
  // Carriers are drip-fed into the sitemap in batches (see sitemapReleases.ts)
  // so search engines aren't hit with all the URLs at once. We still guard
  // against listing a carrier that has no reviewed, indexable content, and
  // de-duplicate in case a slug appears in more than one batch.
  const released = new Set(
    CARRIER_SITEMAP_BATCHES.flat().filter((slug) =>
      CARRIER_CONTENT_SLUGS.has(slug),
    ),
  )

  const entries: MetadataRoute.Sitemap = []

  for (const slug of released) {
    // Real per-carrier release date, not `new Date()` — Google only honours
    // <lastmod> when it's verifiably accurate, and discounts it (or the whole
    // signal) when it's auto-bumped on every build.
    const lastModified = carrierReleaseDate(slug)

    entries.push(
      buildSitemapEntry(`/carriers/${slug}`, {
        lastModified,
        changeFrequency: 'monthly',
        priority: 0.7,
      }),
    )

    // Released carriers with a documented tracking-number format also get a
    // /tracking-number-format page (see app/carriers/[id]/tracking-number-format).
    if (CARRIER_FORMAT_SLUGS.has(slug)) {
      entries.push(
        buildSitemapEntry(`/carriers/${slug}/tracking-number-format`, {
          lastModified,
          changeFrequency: 'monthly',
          priority: 0.6,
        }),
      )
    }
  }

  return sitemapWithLimitGuard('carriers', entries)
}
