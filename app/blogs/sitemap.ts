import type { MetadataRoute } from 'next'
import { listWpPosts, wpPostHref } from '@/lib/api/wordpress'
import { buildSitemapEntry } from '@/lib/seo/sitemap'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const entries: MetadataRoute.Sitemap = [
    buildSitemapEntry('/blogs', { priority: 0.9, changeFrequency: 'daily' }),
  ]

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
        entries.push(
          buildSitemapEntry(wpPostHref(post), {
            lastModified: post.modified ? new Date(post.modified) : undefined,
            changeFrequency: 'monthly',
            priority: 0.6,
          }),
        )
      }
      if (page >= totalPages) break
    } catch {
      break
    }
  }

  return entries
}
