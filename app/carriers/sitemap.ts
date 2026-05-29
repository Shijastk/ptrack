import type { MetadataRoute } from 'next'
import { buildSitemapEntry } from '@/lib/seo/sitemap'
import { CARRIER_CONTENT_SLUGS } from '@/features/carriers/data/carrierContent'

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()

  // Only carriers with reviewed, indexable content are listed.
  return Array.from(CARRIER_CONTENT_SLUGS).map((slug) =>
    buildSitemapEntry(`/carriers/${slug}`, {
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.7,
    }),
  )
}
