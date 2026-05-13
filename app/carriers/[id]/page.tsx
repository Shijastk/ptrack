import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { SectionHeader } from '@/components/ui/SectionHeader'
import {
  CARRIER_BY_SLUG,
  CARRIER_DIRECTORY,
  POPULAR_SLUGS,
} from '@/features/carriers/data/carrierSource'
import { TrackingBox } from './TrackingBox'
import { CarrierFAQ } from './CarrierFAQ'
import { ChevronRightIcon, HelpCircleIcon } from '@/components/ui/Icons'
import { buildFAQ } from '@/features/carriers/utils/buildFAQ'
import { CarrierHero } from '@/components/sections/carriers/detail/CarrierHero'
import { CarrierAbout } from '@/components/sections/carriers/detail/CarrierAbout'
import { HowToTrack } from '@/components/sections/carriers/detail/HowToTrack'
import { ComparisonTable } from '@/components/sections/carriers/detail/ComparisonTable'
import { WhyParceler } from '@/components/sections/carriers/detail/WhyParceler'
import { ContactSection } from '@/components/sections/carriers/detail/ContactSection'
import { MarketplaceStrip } from '@/components/sections/carriers/detail/MarketplaceStrip'
import { RelatedCarriers } from '@/components/sections/carriers/detail/RelatedCarriers'

interface PageProps {
  params: Promise<{ id: string }>
}

export function generateStaticParams() {
  return POPULAR_SLUGS.map((id) => ({ id }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params
  const carrier = CARRIER_BY_SLUG.get(id)

  if (!carrier) {
    return { title: 'Carrier not found — Parceler', robots: { index: false, follow: true } }
  }

  return {
    title: `${carrier.name} Tracking — Parceler`,
    description: carrier.description
      ? `Track your ${carrier.name} parcel in real time. ${carrier.description}`
      : `Track your ${carrier.name} parcel in real time with Parceler.`,
    alternates: { canonical: `/carriers/${carrier.id}` },
    robots: { index: false, follow: true },
  }
}

export default async function CarrierDetailPage({ params }: PageProps) {
  const { id } = await params
  const carrier = CARRIER_BY_SLUG.get(id)

  if (!carrier) notFound()

  const faqItems = buildFAQ(carrier)

  const related = CARRIER_DIRECTORY
    .filter((c) => c.category === carrier.category && c.id !== carrier.id)
    .sort((a, b) => (b.popular ? 1 : 0) - (a.popular ? 1 : 0))
    .slice(0, 6)

  return (
    <main>
      <div className="mx-auto flex max-w-[1160px] items-center gap-2 px-6 py-4 text-sm text-muted">
        <Link href="/carriers" className="text-orange hover:underline">
          Carriers
        </Link>
        <ChevronRightIcon className="h-4 w-4" strokeWidth="2.5" />
        <span className="text-slate">{carrier.name}</span>
      </div>

      <CarrierHero carrier={carrier} />

      <TrackingBox carrierName={carrier.name} carrierSlug={carrier.id} />

      <CarrierAbout carrier={carrier} />

      <HowToTrack carrier={carrier} />

      <ComparisonTable carrier={carrier} />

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
