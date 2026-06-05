import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Container } from '@/components/ui/Container'
import { PageHero } from '@/components/ui/PageHero'
import { BrandLogo } from '@/components/ui/BrandLogo'
import { JsonLd } from '@/components/seo/JsonLd'
import {
  ChevronRightIcon,
  ArrowRightIcon,
  BoxIcon,
} from '@/components/ui/Icons'
import {
  TRACK_BRANDS,
  TRACK_BRAND_BY_SLUG,
  type TrackBrand,
} from '@/features/track/data/brands'
import { hasCarrierContent } from '@/features/carriers/data/carrierContent'
import { buildPageMetadata } from '@/lib/seo/metadata'
import { breadcrumbLd, faqPageLd, webPageLd } from '@/lib/seo/jsonLd'
import { BrandTrackingBox } from './BrandTrackingBox'

interface PageProps {
  params: Promise<{ brand: string }>
}

// Only the curated brand set renders; any other slug 404s.
export const dynamicParams = false

export function generateStaticParams() {
  return TRACK_BRANDS.map((b) => ({ brand: b.slug }))
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { brand: slug } = await params
  const brand = TRACK_BRAND_BY_SLUG.get(slug)

  if (!brand) {
    return {
      title: 'Order tracking not found — Parceler',
      robots: { index: false, follow: true },
    }
  }

  return buildPageMetadata({
    title: `${brand.name} Order Tracking`,
    description: brand.metaDescription,
    path: `/track/${brand.slug}`,
    keywords: brand.keywords,
  })
}

export default async function BrandTrackPage({ params }: PageProps) {
  const { brand: slug } = await params
  const brand = TRACK_BRAND_BY_SLUG.get(slug)
  if (!brand) notFound()

  const path = `/track/${brand.slug}`

  return (
    <main>
      <JsonLd
        data={breadcrumbLd([
          { name: 'Track', path: '/track' },
          { name: `${brand.name} tracking`, path },
        ])}
      />
      <JsonLd data={faqPageLd(brand.faq)} />
      <JsonLd
        data={webPageLd({
          name: `${brand.name} Order Tracking`,
          description: brand.metaDescription,
          path,
        })}
      />

      <nav
        aria-label="Breadcrumb"
        className="mx-auto flex max-w-[1100px] flex-wrap items-center gap-2 px-6 py-4 text-sm text-muted"
      >
        <Link href="/track" className="text-orange hover:underline">
          Track
        </Link>
        <ChevronRightIcon className="h-4 w-4" strokeWidth="2.5" />
        <span className="text-slate">{brand.name} tracking</span>
      </nav>

      <PageHero
        tag={`${brand.category} tracking`}
        tagIcon={<BoxIcon className="h-3.5 w-3.5 text-orange" />}
        title={`Track your ${brand.name}`}
        titleAccent="order"
        description={brand.tagline}
        className="pb-6 pt-12"
      />

      <BrandTrackingBox brandName={brand.name} />

      <Container size="md" className="pb-6">
        <p className="text-[15px] leading-relaxed text-slate">{brand.intro}</p>
      </Container>

      <Container size="md" className="pb-4">
        {/* How shipping works */}
        <section className="mt-6">
          <h2 className="text-xl font-bold text-navy">
            How {brand.name} shipping works
          </h2>
          {brand.shipping.map((para, i) => (
            <p
              key={i}
              className="mt-3 text-[15px] leading-relaxed text-slate"
            >
              {para}
            </p>
          ))}
        </section>

        {/* Carriers — internal links to carrier pages where available */}
        <section className="mt-10">
          <h2 className="text-xl font-bold text-navy">
            Carriers {brand.name} ships with
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-slate">
            {brand.name} orders can arrive via any of these couriers depending
            on your location and shipping method. Parceler detects the right one
            from your tracking number automatically.
          </p>
          <div className="mt-5 flex flex-wrap gap-2.5">
            {brand.carriers.map((carrier) =>
              carrier.slug && hasCarrierContent(carrier.slug) ? (
                <Link
                  key={carrier.name}
                  href={`/carriers/${carrier.slug}`}
                  className="inline-flex items-center gap-1 rounded-full border border-border bg-white px-4 py-2 text-sm font-medium text-slate transition-colors hover:border-orange hover:text-orange"
                >
                  {carrier.name}
                  <ArrowRightIcon className="h-3.5 w-3.5" />
                </Link>
              ) : (
                <span
                  key={carrier.name}
                  className="inline-flex items-center rounded-full border border-border bg-bg px-4 py-2 text-sm font-medium text-muted"
                >
                  {carrier.name}
                </span>
              ),
            )}
          </div>
        </section>

        {/* Find your tracking number */}
        <section className="mt-10 rounded-2xl bg-orange-light p-6">
          <h2 className="text-lg font-bold text-navy">
            Where to find your {brand.name} tracking number
          </h2>
          <p className="mt-2 text-[15px] leading-relaxed text-slate">
            {brand.findNumber}
          </p>
        </section>

        {/* FAQ */}
        <section className="mt-12">
          <h2 className="text-2xl font-bold text-navy">
            {brand.name} tracking — questions answered
          </h2>
          <dl className="mt-6 flex flex-col gap-5">
            {brand.faq.map((item) => (
              <div
                key={item.question}
                className="border-b border-border pb-5 last:border-0"
              >
                <dt className="font-semibold text-navy">{item.question}</dt>
                <dd className="mt-2 text-[15px] leading-relaxed text-slate">
                  {item.answer}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Other brands — internal links */}
        <section className="mt-12">
          <h2 className="text-lg font-bold text-navy">Track other stores</h2>
          <div className="mt-4 flex flex-wrap gap-3">
            {TRACK_BRANDS.filter((b) => b.slug !== brand.slug).map((b) => (
              <OtherBrandLink key={b.slug} brand={b} />
            ))}
            <Link
              href="/carriers"
              className="inline-flex items-center gap-1 rounded-full border border-border bg-white px-4 py-2 text-sm font-medium text-slate transition-colors hover:border-orange hover:text-orange"
            >
              All carriers
            </Link>
          </div>
        </section>
      </Container>
    </main>
  )
}

function OtherBrandLink({ brand }: { brand: TrackBrand }) {
  return (
    <Link
      href={`/track/${brand.slug}`}
      className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-4 py-2 text-sm font-medium text-slate transition-colors hover:border-orange hover:text-orange"
    >
      <span className="relative h-4 w-4 shrink-0">
        <BrandLogo
          domain={brand.domain}
          name={brand.name}
          size={32}
          className="h-full w-full object-contain"
        />
      </span>
      {brand.name}
    </Link>
  )
}
