import type { MetadataRoute } from 'next'
import { buildSitemapEntry } from '@/lib/seo/sitemap'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    buildSitemapEntry('/', { priority: 1.0, changeFrequency: 'weekly' }),
    buildSitemapEntry('/how-it-works', { priority: 0.7, changeFrequency: 'monthly' }),
    buildSitemapEntry('/features', { priority: 0.7, changeFrequency: 'monthly' }),
    buildSitemapEntry('/carriers', { priority: 0.8, changeFrequency: 'weekly' }),
    buildSitemapEntry('/tools', { priority: 0.8, changeFrequency: 'weekly' }),
    buildSitemapEntry('/blogs', { priority: 0.9, changeFrequency: 'daily' }),
    buildSitemapEntry('/contact', { priority: 0.5, changeFrequency: 'monthly' }),
    buildSitemapEntry('/privacy-policy', { priority: 0.3, changeFrequency: 'monthly' }),
    buildSitemapEntry('/terms-of-service', { priority: 0.3, changeFrequency: 'monthly' }),
  ]
}
