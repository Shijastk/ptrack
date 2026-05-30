import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/constants'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      // Unbounded, user-specific URLs — keep crawlers out of them entirely so
      // they don't waste crawl budget or surface shipment data in search.
      disallow: ['/tracking/', '/trackings'],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  }
}
