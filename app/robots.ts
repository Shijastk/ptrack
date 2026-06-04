import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/constants'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      // Unbounded, user-specific URLs — keep crawlers out of them entirely so
      // they don't waste crawl budget or surface shipment data in search.
      // The /wp-* paths are WordPress blog assets proxied to blog.parceler.com
      // (see next.config.ts rewrites); they are not pages and must not be
      // crawled/indexed as such — otherwise Google flags them as redirects.
      disallow: ['/tracking/', '/trackings', '/wp-content/', '/wp-includes/', '/wp-admin/'],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  }
}
