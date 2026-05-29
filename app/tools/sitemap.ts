import type { MetadataRoute } from 'next'
import { buildSitemapEntry } from '@/lib/seo/sitemap'
import { TOOLS } from '@/shared/data/tools'

export default function sitemap(): MetadataRoute.Sitemap {
  return TOOLS.map((tool) =>
    buildSitemapEntry(`/tools/${tool.slug}`, {
      changeFrequency: 'monthly',
      priority: 0.7,
    }),
  )
}
