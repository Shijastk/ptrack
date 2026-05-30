import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Container } from '@/components/ui/Container'
import { PageHero } from '@/components/ui/PageHero'
import { JsonLd } from '@/components/seo/JsonLd'
import {
  ChevronRightIcon,
  GlobeIcon,
  LightningIcon,
  ClockIcon,
  ArrowRightIcon,
} from '@/components/ui/Icons'
import { POPULAR_ROUTES, parseRouteSlug, relatedRoutes } from '@/features/tools/data/routes'
import {
  buildRouteData,
  buildRouteFaq,
  buildRouteIntro,
  formatDistance,
} from '@/features/tools/data/routeContent'
import { COUNTRY_BY_CODE } from '@/features/tools/data/countries'
import { absoluteUrl, buildPageMetadata } from '@/lib/seo/metadata'
import { breadcrumbLd, faqPageLd } from '@/lib/seo/jsonLd'

interface PageProps {
  params: Promise<{ route: string }>
}

// Prerender the popular lanes at build; the long tail (~37k pairs) renders on
// first request and is cached as static HTML. Unknown/invalid slugs hit
// notFound() in the page body and 404.
export function generateStaticParams() {
  return POPULAR_ROUTES.map((r) => ({ route: r.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { route } = await params
  const pair = parseRouteSlug(route)

  if (!pair) {
    return {
      title: 'Route not found — Parceler',
      robots: { index: false, follow: true },
    }
  }

  const fromName = COUNTRY_BY_CODE.get(pair.from)?.name ?? pair.from
  const toName = COUNTRY_BY_CODE.get(pair.to)?.name ?? pair.to

  return buildPageMetadata({
    title: `Shipping Time from ${fromName} to ${toName}`,
    description: `How long does it take to ship a parcel from ${fromName} to ${toName}? See typical transit times by express, standard and economy service — based on real geographic distance.`,
    path: `/tools/transit-time-estimator/${route}`,
    keywords: [
      `${fromName} to ${toName} shipping time`,
      `how long shipping from ${fromName} to ${toName}`,
      `${fromName} to ${toName} delivery time`,
      `parcel transit time ${fromName} ${toName}`,
    ],
  })
}

const TIER_ICON = {
  express: <LightningIcon className="h-5 w-5 text-orange" />,
  standard: <ClockIcon className="h-5 w-5 text-navy" />,
  economy: <GlobeIcon className="h-5 w-5 text-muted" />,
} as const

export default async function TransitRoutePage({ params }: PageProps) {
  const { route } = await params
  const pair = parseRouteSlug(route)
  if (!pair) notFound()

  const data = buildRouteData(pair.from, pair.to)
  if (!data) notFound()

  const intro = buildRouteIntro(data)
  const faq = buildRouteFaq(data)
  const related = relatedRoutes(pair.from, pair.to)
  const path = `/tools/transit-time-estimator/${route}`

  return (
    <main>
      <JsonLd
        data={breadcrumbLd([
          { name: 'Tools', path: '/tools' },
          { name: 'Transit Time Estimator', path: '/tools/transit-time-estimator' },
          { name: `${data.fromName} → ${data.toName}`, path },
        ])}
      />
      <JsonLd data={faqPageLd(faq)} />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: `Shipping time from ${data.fromName} to ${data.toName}`,
          description: `Estimated parcel transit time from ${data.fromName} to ${data.toName} by service level.`,
          url: absoluteUrl(path),
          applicationCategory: 'UtilitiesApplication',
          operatingSystem: 'Web',
          offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
          provider: { '@type': 'Organization', name: 'Parceler', url: absoluteUrl('/') },
        }}
      />

      <nav
        aria-label="Breadcrumb"
        className="mx-auto flex max-w-[1100px] flex-wrap items-center gap-2 px-6 py-4 text-sm text-muted"
      >
        <Link href="/tools" className="text-orange hover:underline">
          Tools
        </Link>
        <ChevronRightIcon className="h-4 w-4" strokeWidth="2.5" />
        <Link
          href="/tools/transit-time-estimator"
          className="text-orange hover:underline"
        >
          Transit Time Estimator
        </Link>
        <ChevronRightIcon className="h-4 w-4" strokeWidth="2.5" />
        <span className="text-slate">
          {data.fromName} → {data.toName}
        </span>
      </nav>

      <PageHero
        tag="Transit time"
        tagIcon={<GlobeIcon className="h-3.5 w-3.5 text-orange" />}
        title={`Shipping time from ${data.fromName} to`}
        titleAccent={data.toName}
        description={`Typical delivery windows for a parcel from ${data.fromName} to ${data.toName}, by service level.`}
        className="pb-10 pt-12"
      />

      <Container size="lg" className="pb-8">
        {/* Tier ranges */}
        <div className="grid gap-4 md:grid-cols-3">
          {data.tiers.map((t) => (
            <div
              key={t.tier}
              className="flex flex-col rounded-2xl bg-white p-6 shadow-sm ring-1 ring-border"
            >
              <div className="flex items-center gap-2">
                {TIER_ICON[t.tier]}
                <span className="font-semibold text-navy">{t.label}</span>
              </div>
              <div className="mt-4">
                <span className="block whitespace-nowrap text-4xl font-bold leading-none text-navy tabular-nums">
                  {t.minDays}–{t.maxDays}
                </span>
                <span className="mt-1.5 block text-[13px] text-muted">
                  business days
                </span>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-4 text-sm text-muted">
          {data.laneLabel} · ~{formatDistance(data.distanceKm)} · estimated from
          country centroids. Customs, holidays and remote areas can add time. Not a
          quote.
        </p>

        <p className="mt-8 text-[15px] leading-relaxed text-slate">{intro}</p>

        <div className="mt-6">
          <Link
            href="/tools/transit-time-estimator"
            className="inline-flex items-center gap-2 rounded-lg bg-orange px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-orange-dark"
          >
            Try the live estimator
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>
      </Container>

      {/* FAQ */}
      <Container size="lg" className="pb-16">
        <section className="mt-8">
          <h2 className="text-2xl font-bold text-navy">
            {data.fromName} → {data.toName} — questions answered
          </h2>
          <dl className="mt-6 flex flex-col gap-5">
            {faq.map((item) => (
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

        {/* Related routes — internal links */}
        <section className="mt-14">
          <h2 className="text-xl font-bold text-navy">Related routes</h2>
          <div className="mt-5 flex flex-col gap-6">
            {related.map((group) => (
              <div key={group.title}>
                <h3 className="text-[13px] font-semibold uppercase tracking-widest text-muted">
                  {group.title}
                </h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {group.routes.map((r) => {
                    const rFrom = COUNTRY_BY_CODE.get(r.from)?.name ?? r.from
                    const rTo = COUNTRY_BY_CODE.get(r.to)?.name ?? r.to
                    return (
                      <li key={r.slug}>
                        <Link
                          href={`/tools/transit-time-estimator/${r.slug}`}
                          className="inline-flex items-center gap-1 rounded-full border border-border bg-white px-3 py-1.5 text-[13px] font-medium text-slate transition-colors hover:border-orange hover:text-orange"
                        >
                          {rFrom} → {rTo}
                        </Link>
                      </li>
                    )
                  })}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </Container>
    </main>
  )
}
