import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/constants'
import { listWpPosts, wpPostHref } from '@/lib/api/wordpress'
import { TOOLS } from '@/shared/data/tools'
import { CARRIER_CONTENT_SLUGS } from '@/features/carriers/data/carrierContent'

const STATIC_PATHS: Array<{ path: string; changeFrequency: 'daily' | 'weekly' | 'monthly'; priority: number }> = [
  { path: '/', changeFrequency: 'weekly', priority: 1.0 },
  { path: '/how-it-works', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/features', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/carriers', changeFrequency: 'weekly', priority: 0.8 },
  { path: '/tools', changeFrequency: 'weekly', priority: 0.8 },
  { path: '/blogs', changeFrequency: 'daily', priority: 0.9 },
  { path: '/privacy-policy', changeFrequency: 'monthly', priority: 0.3 },
  { path: '/terms-of-service', changeFrequency: 'monthly', priority: 0.3 },
  ...TOOLS.map((tool) => ({
    path: `/tools/${tool.slug}`,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  })),
]

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date()
  const staticEntries: MetadataRoute.Sitemap = STATIC_PATHS.map((entry) => ({
    url: `${SITE_URL}${entry.path}`,
    lastModified: now,
    changeFrequency: entry.changeFrequency,
    priority: entry.priority,
  }))

  // Only include carrier detail pages that have reviewed, indexable content.
  const carrierEntries: MetadataRoute.Sitemap = Array.from(CARRIER_CONTENT_SLUGS).map(
    (slug) => ({
      url: `${SITE_URL}/carriers/${slug}`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.7,
    }),
  )

  const blogEntries = await collectBlogEntries()

  return [...staticEntries, ...carrierEntries, ...blogEntries]
}

async function collectBlogEntries(): Promise<MetadataRoute.Sitemap> {
  const entries: MetadataRoute.Sitemap = []
  let page = 1
  const perPage = 100
  const maxPages = 20

  for (; page <= maxPages; page++) {
    try {
      const { posts, totalPages } = await listWpPosts(
        { page, perPage },
        { tags: ['blogs', 'sitemap'] },
      )
      if (posts.length === 0) break
      for (const post of posts) {
        entries.push({
          url: `${SITE_URL}${wpPostHref(post)}`,
          lastModified: post.modified ? new Date(post.modified) : undefined,
          changeFrequency: 'monthly',
          priority: 0.6,
        })
      }
      if (page >= totalPages) break
    } catch {
      break
    }
  }

  return entries
}
