import { NextResponse } from 'next/server'
import { absoluteSiteUrl, buildSitemapIndexXml } from '@/lib/seo/sitemap'

export async function GET() {
  const now = new Date()
  const xml = buildSitemapIndexXml([
    { url: absoluteSiteUrl('/pages/sitemap.xml'), lastModified: now },
    { url: absoluteSiteUrl('/carriers/sitemap.xml'), lastModified: now },
    { url: absoluteSiteUrl('/track/sitemap.xml'), lastModified: now },
    { url: absoluteSiteUrl('/tools/sitemap.xml'), lastModified: now },
    // Curated seed of transit lanes (country pairs + marquee city corridors).
    // The on-demand long tail is discovered via internal links + the generated
    // tier; see features/tools/data/transitSeedLanes.ts.
    {
      url: absoluteSiteUrl('/tools/transit-time-estimator/sitemap.xml'),
      lastModified: now,
    },
    { url: absoluteSiteUrl('/blogs/sitemap.xml'), lastModified: now },
  ])

  return new NextResponse(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
    },
  })
}
