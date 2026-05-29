import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { TOOLS, TOOL_BY_SLUG } from '@/shared/data/tools'
import { TOOL_PAGES } from '@/features/tools/pages'
import { absoluteUrl, buildPageMetadata } from '@/lib/seo/metadata'
import { breadcrumbLd, faqPageLd } from '@/lib/seo/jsonLd'
import { JsonLd } from '@/components/seo/JsonLd'
import { ToolPageShell } from './ToolPageShell'

interface PageProps {
  params: Promise<{ 'tool-name': string }>
}

export function generateStaticParams() {
  return TOOLS.map((tool) => ({ 'tool-name': tool.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { 'tool-name': slug } = await params
  const tool = TOOL_BY_SLUG.get(slug)

  if (!tool) {
    return { title: 'Tool not found — Parceler', robots: { index: false, follow: true } }
  }

  return buildPageMetadata({
    title: `${tool.name} Tool`,
    description: tool.description,
    path: `/tools/${tool.slug}`,
    keywords: tool.keywords,
  })
}

export default async function ToolPage({ params }: PageProps) {
  const { 'tool-name': slug } = await params
  const tool = TOOL_BY_SLUG.get(slug)

  if (!tool) notFound()

  const page = TOOL_PAGES[tool.slug]

  return (
    <>
      <JsonLd
        data={breadcrumbLd([
          { name: 'Tools', path: '/tools' },
          { name: tool.name, path: `/tools/${tool.slug}` },
        ])}
      />
      {page && page.faq.length > 0 && <JsonLd data={faqPageLd(page.faq)} />}
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: tool.name,
          description: tool.description,
          url: absoluteUrl(`/tools/${tool.slug}`),
          applicationCategory: 'UtilitiesApplication',
          operatingSystem: 'Web',
          offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
          provider: { '@type': 'Organization', name: 'Parceler', url: absoluteUrl('/') },
        }}
      />
      <ToolPageShell tool={tool} Body={page?.Body} />
    </>
  )
}
