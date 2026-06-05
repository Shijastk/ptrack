import type { MetadataRoute } from 'next'
import { buildSitemapEntry, sitemapWithLimitGuard } from '@/lib/seo/sitemap'
import { TRACK_BRANDS } from '@/features/track/data/brands'

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()

  const entries: MetadataRoute.Sitemap = [
    buildSitemapEntry('/track', {
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.8,
    }),
    ...TRACK_BRANDS.map((brand) =>
      buildSitemapEntry(`/track/${brand.slug}`, {
        lastModified: now,
        changeFrequency: 'weekly',
        priority: 0.7,
      }),
    ),
  ]

  return sitemapWithLimitGuard('track', entries)
}
