import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Container } from '@/components/ui/Container'
import { PageHero } from '@/components/ui/PageHero'
import { JsonLd } from '@/components/seo/JsonLd'
import {
  ChevronRightIcon,
  ArrowRightIcon,
  CheckCircleIcon,
  InfoIcon,
  BoxIcon,
} from '@/components/ui/Icons'
import { CARRIER_BY_SLUG } from '@/features/carriers/data/carrierSource'
import { hasCarrierContent } from '@/features/carriers/data/carrierContent'
import { RELEASED_CARRIER_SLUGS } from '@/features/carriers/data/carrierContent/sitemapReleases'
import {
  getCarrierFormats,
  CARRIER_FORMAT_SLUGS,
  type CarrierFormatEntry,
} from '@/features/tools/data/carrierFormatLookup'
import { absoluteUrl, buildPageMetadata } from '@/lib/seo/metadata'
import { breadcrumbLd, faqPageLd } from '@/lib/seo/jsonLd'
import { TrackingBox } from '../TrackingBox'

interface PageProps {
  params: Promise<{ id: string }>
}

// Format pages exist only for carriers that are (a) released to the sitemap and
// (b) have a documented tracking-number format. Released carriers are always a
// subset of the content set, so the breadcrumb parent (/carriers/[id]) always
// resolves. dynamicParams = false so any other slug 404s instead of rendering an
// empty page.
export const dynamicParams = false

const FORMAT_PAGE_SLUGS = Array.from(RELEASED_CARRIER_SLUGS).filter((slug) =>
  CARRIER_FORMAT_SLUGS.has(slug),
)

export function generateStaticParams() {
  return FORMAT_PAGE_SLUGS.map((id) => ({ id }))
}

function lengthSummary(formats: readonly CarrierFormatEntry[]): string {
  const lengths = Array.from(new Set(formats.map((f) => f.length))).sort(
    (a, b) => a - b,
  )
  if (lengths.length === 1) return `${lengths[0]} characters`
  return `${lengths[0]}–${lengths[lengths.length - 1]} characters`
}

function buildFaq(carrierName: string, formats: readonly CarrierFormatEntry[]) {
  const examples = formats
    .slice(0, 3)
    .map((f) => f.example)
    .join(', ')
  const verified = formats.filter((f) => f.checksum)

  const faq = [
    {
      question: `What does a ${carrierName} tracking number look like?`,
      answer: `${carrierName} uses ${
        formats.length === 1 ? 'one main format' : `${formats.length} formats`
      }. Examples: ${examples}. Most ${carrierName} tracking numbers are ${lengthSummary(
        formats,
      )} long.`,
    },
    {
      question: `How many digits is a ${carrierName} tracking number?`,
      answer: `A ${carrierName} tracking number is typically ${lengthSummary(
        formats,
      )}, depending on the service used.`,
    },
    {
      question: `How do I check if my ${carrierName} tracking number is valid?`,
      answer: verified.length
        ? `${carrierName} tracking numbers include a built-in check digit, so a mistyped number can be caught before you track. Paste yours into Parceler's Tracking Number Format Detector to validate it instantly.`
        : `Paste your number into Parceler's Tracking Number Format Detector — it matches the structure against known ${carrierName} formats and flags numbers that don't fit.`,
    },
    {
      question: `Where do I find my ${carrierName} tracking number?`,
      answer: `Your ${carrierName} tracking number is on the shipping confirmation email or SMS, the receipt or label from the sender, and inside your order details on the store where you bought the item.`,
    },
  ]
  return faq
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { id } = await params
  const carrier = CARRIER_BY_SLUG.get(id)

  if (!carrier) {
    return {
      title: 'Tracking number format not found — Parceler',
      robots: { index: false, follow: true },
    }
  }

  return buildPageMetadata({
    title: `${carrier.name} Tracking Number Format`,
    description: `What does a ${carrier.name} tracking number look like? See the format, length, real examples and how to validate a ${carrier.name} tracking number.`,
    path: `/carriers/${carrier.id}/tracking-number-format`,
    keywords: [
      `${carrier.name} tracking number format`,
      `${carrier.name} tracking number`,
      `what does a ${carrier.name} tracking number look like`,
      `${carrier.name} tracking number example`,
      `${carrier.name} tracking number length`,
    ],
  })
}

export default async function CarrierFormatPage({ params }: PageProps) {
  const { id } = await params
  const carrier = CARRIER_BY_SLUG.get(id)
  if (!carrier) notFound()

  const formats = getCarrierFormats(carrier.id)
  if (formats.length === 0) notFound()

  const faq = buildFaq(carrier.name, formats)
  const path = `/carriers/${carrier.id}/tracking-number-format`
  const anyUnverified = formats.some((f) => f.unverified)
  const showCarrierLink = hasCarrierContent(carrier.id)

  return (
    <main>
      <JsonLd
        data={breadcrumbLd([
          { name: 'Carriers', path: '/carriers' },
          { name: carrier.name, path: `/carriers/${carrier.id}` },
          { name: 'Tracking number format', path },
        ])}
      />
      <JsonLd data={faqPageLd(faq)} />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'TechArticle',
          headline: `${carrier.name} tracking number format`,
          description: `The structure, length and examples of ${carrier.name} tracking numbers, and how to validate one.`,
          url: absoluteUrl(path),
          author: { '@type': 'Organization', name: 'Parceler', url: absoluteUrl('/') },
          publisher: {
            '@type': 'Organization',
            name: 'Parceler',
            logo: { '@type': 'ImageObject', url: absoluteUrl('/logo.png') },
          },
        }}
      />

      <nav
        aria-label="Breadcrumb"
        className="mx-auto flex max-w-[1100px] flex-wrap items-center gap-2 px-6 py-4 text-sm text-muted"
      >
        <Link href="/carriers" className="text-orange hover:underline">
          Carriers
        </Link>
        <ChevronRightIcon className="h-4 w-4" strokeWidth="2.5" />
        {showCarrierLink ? (
          <Link
            href={`/carriers/${carrier.id}`}
            className="text-orange hover:underline"
          >
            {carrier.name}
          </Link>
        ) : (
          <span className="text-slate">{carrier.name}</span>
        )}
        <ChevronRightIcon className="h-4 w-4" strokeWidth="2.5" />
        <span className="text-slate">Tracking number format</span>
      </nav>

      <PageHero
        tag="Tracking number format"
        tagIcon={<BoxIcon className="h-3.5 w-3.5 text-orange" />}
        title={`${carrier.name} tracking number`}
        titleAccent="format"
        description={`What a ${carrier.name} tracking number looks like — structure, length and real examples — plus how to check that yours is valid.`}
        className="pb-10 pt-12"
      />

      <Container size="lg" className="pb-8">
        <p className="text-[15px] leading-relaxed text-slate">
          {carrier.name} issues tracking numbers in{' '}
          {formats.length === 1 ? 'a single format' : `${formats.length} formats`},
          shown below with a real-world example for each. Numbers are typically{' '}
          {lengthSummary(formats)} long. Once you have yours, track it live with
          Parceler — no account needed.
        </p>

        {/* Format cards */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {formats.map((f) => (
            <div
              key={f.label}
              className="flex flex-col rounded-2xl bg-white p-6 shadow-sm ring-1 ring-border"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="font-semibold text-navy">{f.label}</span>
                {f.checksum ? (
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-green-bg px-2.5 py-1 text-[11px] font-semibold text-green">
                    <CheckCircleIcon className="h-3 w-3" />
                    Check-digit verified
                  </span>
                ) : f.unverified ? (
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-orange-light px-2.5 py-1 text-[11px] font-semibold text-orange-dark">
                    <InfoIcon className="h-3 w-3" />
                    Community-reported
                  </span>
                ) : null}
              </div>
              <code className="mt-4 block break-all rounded-lg bg-gray-100 px-3 py-2 font-mono text-[15px] font-semibold text-navy">
                {f.example}
              </code>
              <span className="mt-2 text-[13px] text-muted">
                {f.length} characters
              </span>
              {f.note && (
                <p className="mt-3 text-[13px] leading-relaxed text-slate">
                  {f.note}
                </p>
              )}
            </div>
          ))}
        </div>

        {anyUnverified && (
          <p className="mt-4 text-[13px] text-muted">
            Formats marked “community-reported” are sourced from public
            submissions and have not been check-digit verified. They’re a strong
            guide but can vary by service.
          </p>
        )}

        {/* CTA — track box, conversion */}
        <div className="mt-12">
          <h2 className="text-xl font-bold text-navy">
            Track your {carrier.name} parcel
          </h2>
          <p className="mt-2 text-[15px] text-slate">
            Got your number? Paste it in to see the latest status, route and
            estimated delivery.
          </p>
        </div>
      </Container>

      <TrackingBox carrierName={carrier.name} carrierSlug={carrier.id} />

      <Container size="lg" className="pb-16">
        {/* How to read it */}
        <section className="mt-6">
          <h2 className="text-xl font-bold text-navy">
            How to read a {carrier.name} tracking number
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-slate">
            Most tracking numbers combine a service or product prefix, a serial
            number that uniquely identifies your shipment, and (for many
            carriers) a final check digit used to catch typos. International
            postal items often follow the UPU S10 standard — two letters, nine
            digits and a two-letter country code, e.g. <code>RR123456789GB</code>
            . If a number doesn’t match any known {carrier.name} pattern, it may
            belong to a different carrier or have been entered incorrectly.
          </p>
          <div className="mt-5">
            <Link
              href="/tools/tracking-number-format-detector"
              className="inline-flex items-center gap-2 rounded-lg bg-orange px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-orange-dark"
            >
              Validate any tracking number
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
        </section>

        {/* FAQ */}
        <section className="mt-12">
          <h2 className="text-2xl font-bold text-navy">
            {carrier.name} tracking number — questions answered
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

        {/* Internal links */}
        <section className="mt-12 flex flex-wrap gap-3">
          {showCarrierLink && (
            <Link
              href={`/carriers/${carrier.id}`}
              className="inline-flex items-center gap-1 rounded-full border border-border bg-white px-4 py-2 text-sm font-medium text-slate transition-colors hover:border-orange hover:text-orange"
            >
              {carrier.name} tracking guide
            </Link>
          )}
          <Link
            href="/tools/tracking-number-format-detector"
            className="inline-flex items-center gap-1 rounded-full border border-border bg-white px-4 py-2 text-sm font-medium text-slate transition-colors hover:border-orange hover:text-orange"
          >
            Tracking Number Format Detector
          </Link>
          <Link
            href="/carriers"
            className="inline-flex items-center gap-1 rounded-full border border-border bg-white px-4 py-2 text-sm font-medium text-slate transition-colors hover:border-orange hover:text-orange"
          >
            All carriers
          </Link>
        </section>
      </Container>
    </main>
  )
}
