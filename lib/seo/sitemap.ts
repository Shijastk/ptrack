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

// A single sitemap file may hold at most 50,000 URLs (sitemaps.org). We're well
// under that today (curated lanes + content carriers), so we don't paginate yet
// — but guard the build so we split (via Next's generateSitemaps) BEFORE we ever
// silently truncate. `label` identifies which sitemap tripped the guard.
const SITEMAP_MAX_URLS = 50_000
const SITEMAP_WARN_AT = 45_000

export function sitemapWithLimitGuard(
  label: string,
  entries: MetadataRoute.Sitemap,
): MetadataRoute.Sitemap {
  if (entries.length > SITEMAP_MAX_URLS) {
    throw new Error(
      `Sitemap "${label}" has ${entries.length} URLs, over the ${SITEMAP_MAX_URLS} ` +
        `per-file limit. Paginate it with generateSitemaps before deploying.`,
    )
  }
  if (entries.length >= SITEMAP_WARN_AT) {
    console.warn(
      `[sitemap] "${label}" is at ${entries.length}/${SITEMAP_MAX_URLS} URLs — ` +
        `plan generateSitemaps pagination soon.`,
    )
  }
  return entries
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
