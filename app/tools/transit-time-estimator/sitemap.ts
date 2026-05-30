import type { MetadataRoute } from 'next'
import { buildSitemapEntry } from '@/lib/seo/sitemap'
import { POPULAR_ROUTES } from '@/features/tools/data/routes'

// Only the popular lanes (the ones prerendered at build) are advertised here.
// Every other country pair is still a valid, indexable page, but it is generated
// on demand when a user picks it or a crawler follows an on-page "related routes"
// link — so the long tail grows from real demand instead of flooding the sitemap
// with ~37k templated URLs at once.
export default function sitemap(): MetadataRoute.Sitemap {
  return POPULAR_ROUTES.map((route) =>
    buildSitemapEntry(`/tools/transit-time-estimator/${route.slug}`, {
      changeFrequency: 'monthly',
      priority: 0.6,
    }),
  )
}
