import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { SectionHeader } from '@/components/ui/SectionHeader'
import {
  CARRIER_BY_SLUG,
  VISIBLE_CARRIERS,
} from '@/features/carriers/data/carrierSource'
import {
  CARRIER_CONTENT_SLUGS,
  getCarrierContent,
  hasCarrierContent,
} from '@/features/carriers/data/carrierContent'
import { absoluteUrl } from '@/lib/seo/metadata'
import { TrackingBox } from './TrackingBox'
import { CarrierFAQ, type CarrierFAQItem } from './CarrierFAQ'
import { ChevronRightIcon, HelpCircleIcon } from '@/components/ui/Icons'
import { buildFAQ } from '@/features/carriers/utils/buildFAQ'
import { CarrierHero } from '@/components/sections/carriers/detail/CarrierHero'
import { CarrierAbout } from '@/components/sections/carriers/detail/CarrierAbout'
import { CarrierServices } from '@/components/sections/carriers/detail/CarrierServices'
import { CategoryHighlight } from '@/components/sections/carriers/detail/CategoryHighlight'
import { HowToTrack } from '@/components/sections/carriers/detail/HowToTrack'
import { ComparisonTable } from '@/components/sections/carriers/detail/ComparisonTable'
import { WhyParceler } from '@/components/sections/carriers/detail/WhyParceler'
import { ContactSection } from '@/components/sections/carriers/detail/ContactSection'
import { MarketplaceStrip } from '@/components/sections/carriers/detail/MarketplaceStrip'
import { RelatedCarriers } from '@/components/sections/carriers/detail/RelatedCarriers'
import {
  getCarrierAccent,
  getCategoryProfile,
  type CarrierSectionKey,
} from '@/features/carriers/utils/carrierTheme'

interface PageProps {
  params: Promise<{ id: string }>
}

// Only carriers with reviewed, indexable content get a real page. Every other
// directory slug (~3,100 of them) 404s instead of rendering a thin, near-
// duplicate noindex page — no crawl-budget waste and no noindex/self-canonical
// mixed signal. Released carriers are always a subset of the content set, so
// nothing that is actually linked or in the sitemap is affected.
export const dynamicParams = false

export function generateStaticParams() {
  return Array.from(CARRIER_CONTENT_SLUGS).map((id) => ({ id }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params
  const carrier = CARRIER_BY_SLUG.get(id)

  if (!carrier) {
    return { title: 'Carrier not found — Parceler', robots: { index: false, follow: true } }
  }

  return {
    // Bare title — the root layout's `%s · Parceler` template adds the brand,
    // matching the separator used across tools/transit pages.
    title: `${carrier.name} Tracking`,
    description: carrier.description
      ? `Track your ${carrier.name} parcel in real time. ${carrier.description}`
      : `Track your ${carrier.name} parcel in real time with Parceler.`,
    // Carrier-specific long-tail terms — the exact phrasings people search for
    // a single courier (brand + intent), generated per carrier.
    keywords: [
      `${carrier.name} tracking`,
      `${carrier.name} track package`,
      `${carrier.name} tracking number`,
      `${carrier.name} parcel tracking`,
      `${carrier.name} delivery status`,
      `track ${carrier.name} order`,
      `${carrier.name} shipment tracking`,
    ],
    alternates: { canonical: `/carriers/${carrier.id}` },
    // Only index carriers that have reviewed, unique content — keeps thin/
    // duplicate long-tail pages out of the index until they are filled in.
    robots: { index: hasCarrierContent(id), follow: true },
  }
}

export default async function CarrierDetailPage({ params }: PageProps) {
  const { id } = await params
  const carrier = CARRIER_BY_SLUG.get(id)

  if (!carrier) notFound()

  const content = await getCarrierContent(id)

  const faqItems: CarrierFAQItem[] = content?.faqs?.length
    ? content.faqs.map((item, i) => ({
        id: `faq-${i}`,
        question: item.q,
        answer: item.a,
      }))
    : buildFAQ(carrier)

  // Only link out to carriers that are released to the sitemap, so we don't
  // create crawl paths to pages that aren't yet advertised for indexing.
  const related = VISIBLE_CARRIERS
    .filter((c) => c.category === carrier.category && c.id !== carrier.id)
    .sort((a, b) => (b.popular ? 1 : 0) - (a.popular ? 1 : 0))
    .slice(0, 6)

  // Per-carrier brand accent + category-driven section order, so no two detail
  // pages render as the same template.
  const accent = getCarrierAccent(carrier)
  const profile = getCategoryProfile(carrier.category)

  const sectionMap: Record<CarrierSectionKey, ReactNode> = {
    about: <CarrierAbout key="about" carrier={carrier} content={content} />,
    services: <CarrierServices key="services" carrier={carrier} content={content} />,
    highlight: <CategoryHighlight key="highlight" carrier={carrier} accent={accent} />,
    howto: <HowToTrack key="howto" carrier={carrier} content={content} />,
    comparison: <ComparisonTable key="comparison" carrier={carrier} />,
  }

  // Structured data — only emitted for indexed (content-having) carriers.
  const jsonLd = content
    ? {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Carriers', item: absoluteUrl('/carriers') },
              { '@type': 'ListItem', position: 2, name: carrier.name, item: absoluteUrl(`/carriers/${carrier.id}`) },
            ],
          },
          {
            '@type': 'Service',
            name: `${carrier.name} tracking`,
            serviceType: 'Package tracking',
            description: `Track ${carrier.name} parcels in real time with Parceler.`,
            areaServed: carrier.country || carrier.region,
            provider: { '@type': 'Organization', name: 'Parceler', url: absoluteUrl('/') },
            url: absoluteUrl(`/carriers/${carrier.id}`),
          },
          {
            '@type': 'FAQPage',
            mainEntity: faqItems.map((item) => ({
              '@type': 'Question',
              name: item.question,
              acceptedAnswer: { '@type': 'Answer', text: item.answer },
            })),
          },
        ],
      }
    : null

  return (
    <main>
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}
      <div className="mx-auto flex max-w-[1280px] items-center gap-2 px-6 py-4 text-sm text-muted">
        <Link href="/carriers" className="text-orange hover:underline">
          Carriers
        </Link>
        <ChevronRightIcon className="h-4 w-4" strokeWidth="2.5" />
        <span className="text-slate">{carrier.name}</span>
      </div>

      <CarrierHero carrier={carrier} content={content} accent={accent} />

      <TrackingBox carrierName={carrier.name} carrierSlug={carrier.id} />

      {profile.sectionOrder.map((key) => sectionMap[key])}

      <WhyParceler carrier={carrier} />

      <ContactSection carrier={carrier} />

      <MarketplaceStrip />

      <section className="mx-auto max-w-[860px] px-6 py-20">
        <SectionHeader
          tag="FAQ"
          title={`${carrier.name} tracking — questions answered`}
          tagIcon={<HelpCircleIcon className="h-3.5 w-3.5" strokeWidth="2.5" />}
        />
        <CarrierFAQ items={faqItems} />
      </section>

      <RelatedCarriers carrier={carrier} related={related} />
    </main>
  )
}
