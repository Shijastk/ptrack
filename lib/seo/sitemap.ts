import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/constants'

export function absoluteSiteUrl(path: string): string {
  const normalized = path.startsWith('/') ? path : `/${path}`
  return `${SITE_URL}${normalized}`
}

export function buildSitemapEntry(
  path: string,
  options: {
    lastModified?: string | Date
    changeFrequency?: MetadataRoute.Sitemap[number]['changeFrequency']
    priority?: number
  } = {},
): MetadataRoute.Sitemap[number] {
  return {
    url: absoluteSiteUrl(path),
    lastModified: options.lastModified,
    changeFrequency: options.changeFrequency ?? 'weekly',
    priority: options.priority,
  }
}

function escapeXml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;')
}

export function buildSitemapIndexXml(
  entries: Array<{ url: string; lastModified?: string | Date }>,
): string {
  const body = entries
    .map((entry) => {
      const lastmod = entry.lastModified
        ? `<lastmod>${new Date(entry.lastModified).toISOString()}</lastmod>`
        : ''

      return `<sitemap><loc>${escapeXml(entry.url)}</loc>${lastmod}</sitemap>`
    })
    .join('')

  return `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${body}</sitemapindex>`
}
