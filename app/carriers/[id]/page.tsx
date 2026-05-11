import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { SectionHeader } from '@/components/ui/SectionHeader'
import {
  CARRIER_DIRECTORY,
  CATEGORY_LABELS,
  getInitials,
  isLightColor,
  type DirectoryCarrier,
} from '@/data/carriersDirectory'
import { popularCarriers } from '@/data/carriers'
import { TrackingBox } from './TrackingBox'
import { CarrierFAQ, type CarrierFAQItem } from './CarrierFAQ'
import {
  ChevronRightIcon,
  MapPinIcon,
  GlobeIcon,
  LinkIcon,
  MessageCircleIcon,
  PhoneIcon,
  HelpCircleIcon,
  CheckIcon,
} from '@/components/ui/Icons'

const LOGO_MAP: Record<string, React.ReactNode> = Object.fromEntries(
  popularCarriers.filter((c) => c.logo).map((c) => [c.id, c.logo]),
)

interface PageProps {
  params: Promise<{ id: string }>
}

export function generateStaticParams() {
  return CARRIER_DIRECTORY.map((c) => ({ id: c.id }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params
  const carrier = CARRIER_DIRECTORY.find((c) => c.id === id)

  if (!carrier) {
    return { title: 'Carrier not found — Parceler' }
  }

  return {
    title: `${carrier.name} Tracking — Parceler`,
    description: `Track your ${carrier.name} parcel in real time. ${carrier.description}`,
    alternates: { canonical: `/carriers/${carrier.id}` },
  }
}

function buildFAQ(carrier: DirectoryCarrier): CarrierFAQItem[] {
  const isPostal = carrier.category === 'postal'
  const isExpress = carrier.category === 'express'

  const deliveryWindow = isExpress
    ? '1–5 business days for express services and 3–10 business days for ground or international shipments'
    : isPostal
      ? '3–10 business days domestically and 10–30 business days for international mail, depending on customs and destination country'
      : '2–7 business days within their primary service area, with longer windows for cross-border deliveries'

  const formatHint = isExpress
    ? `${carrier.name} typically uses 10–15 character alphanumeric tracking numbers, often prefixed with a service code.`
    : isPostal
      ? `${carrier.name} uses standard 13-character UPU codes (two letters, nine digits, two-letter country code) for international mail, plus shorter domestic formats.`
      : `${carrier.name} uses a mix of numeric and alphanumeric tracking IDs, typically 10–16 characters long, sometimes including a barcode prefix.`

  const internationalAnswer = isPostal
    ? `Yes. ${carrier.name} hands international shipments off to a partner postal service in the destination country, and Parceler stitches both legs together so you see the full origin-to-doorstep journey in one timeline.`
    : isExpress
      ? `Yes. ${carrier.name} ships to most countries directly. Parceler shows clearance, customs, and last-mile events in one place — no need to switch tracking sites at the border.`
      : `Internationally-bound parcels are usually handed off to a partner carrier in the destination country. Parceler automatically detects the handoff and continues tracking on the receiving carrier.`

  return [
    {
      id: 'delivery-time',
      question: `How long does ${carrier.name} take to deliver a parcel?`,
      answer: `${carrier.name} typically takes ${deliveryWindow}. Actual delivery times depend on the service level selected at checkout, the origin and destination, customs clearance for international shipments, and operational factors like weather or peak-season volume in ${carrier.region}.`,
    },
    {
      id: 'status-meanings',
      question: `What do "in transit" and "out for delivery" mean on ${carrier.name} tracking?`,
      answer: `"In transit" means your parcel has been picked up and is moving through ${carrier.name}'s network — it may be at a sorting facility, on a vehicle between hubs, or undergoing customs review. "Out for delivery" means it has reached the final delivery branch and is on the courier's vehicle for delivery to your address today. Parceler shows the exact timestamp and location of each status change so you always know where your package actually is.`,
    },
    {
      id: 'no-update',
      question: `Why has my ${carrier.name} tracking not updated for several days?`,
      answer: `Tracking gaps of 2–5 days are normal during long-haul transit, customs clearance, or when a parcel moves between ${carrier.name} and a partner carrier. Updates are recorded when the parcel is physically scanned at a facility — so a parcel can be moving steadily without producing new events. If there is no update for more than 7 business days, contact ${carrier.name} customer service with your tracking number.`,
    },
    {
      id: 'format',
      question: `What is the tracking number format for ${carrier.name}?`,
      answer: `${formatHint} Parceler auto-detects ${carrier.name} numbers, so you can paste any format you find on your shipping confirmation email, invoice, or order page — there is no need to know the exact pattern in advance.`,
    },
    {
      id: 'international',
      question: `Can I track ${carrier.name} parcels internationally with Parceler?`,
      answer: internationalAnswer,
    },
  ]
}

const FEATURE_BULLETS = [
  'Real-time status updates the moment they hit the carrier network.',
  'One search box for 230+ carriers worldwide.',
  'Optional email and push alerts on every status change.',
  'Bulk tracking — paste dozens of numbers, auto-detected.',
  'Status events translated into 30+ languages.',
  'Free for shoppers. No sign-up, no paywall.',
]

const COMPARISON_ROWS: Array<{
  label: string
  parceler: 'yes' | 'no' | string
  carrier: 'yes' | 'no' | string
}> = [
  { label: 'Live tracking', parceler: 'yes', carrier: 'yes' },
  { label: 'Multiple carriers in one place', parceler: 'yes', carrier: 'no' },
  { label: 'Cross-border handoff stitching', parceler: 'yes', carrier: 'no' },
  { label: 'Push & email notifications', parceler: 'yes', carrier: 'Limited' },
  { label: 'Tracking translated to your language', parceler: 'yes', carrier: 'no' },
  { label: 'Public API for sellers', parceler: 'yes', carrier: 'Varies' },
  { label: 'Branded post-purchase pages', parceler: 'yes', carrier: 'no' },
]

const MARKETPLACES = ['Amazon', 'Shopify', 'AliExpress', 'Shein', 'eBay', 'TikTok Shop', 'Etsy', 'Temu']

export default async function CarrierDetailPage({ params }: PageProps) {
  const { id } = await params
  const carrier = CARRIER_DIRECTORY.find((c) => c.id === id)

  if (!carrier) notFound()

  const initials = getInitials(carrier.name)
  const light = isLightColor(carrier.color)
  const heroLogo = LOGO_MAP[carrier.id]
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

      <section className="border-y border-border bg-bg py-16">
        <div className="mx-auto flex max-w-[1160px] flex-col items-center justify-center gap-5 px-6 text-center md:flex-row md:text-left">
          {heroLogo ? (
            <div className="flex h-20 w-20 shrink-0 items-center justify-center">{heroLogo}</div>
          ) : (
            <div
              className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl text-2xl font-bold"
              style={{ background: carrier.color, color: light ? '#0F172A' : '#fff' }}
            >
              {initials}
            </div>
          )}

          <h1 className="text-3xl font-extrabold tracking-tight text-navy sm:text-4xl md:text-5xl">
            {carrier.name} Tracking
          </h1>
        </div>
      </section>

      <div className="px-6 pt-12">
        <p className="mx-auto max-w-3xl text-center leading-relaxed text-muted">
          Track your {carrier.name} parcel with unparalleled ease and precision.
          Enter your {carrier.name} tracking number below for live status updates
          that bring you into the heart of the delivery process. As your shipment
          arrives from origin to your doorstep, our tracking service provides
          real-time insights every step of the journey. {carrier.description}
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-8 py-8 text-sm text-slate">
        <div className="flex items-center gap-2">
          <MapPinIcon className="h-4 w-4 text-muted" />
          {carrier.country}
        </div>

        <div className="flex items-center gap-2">
          <GlobeIcon className="h-4 w-4 text-muted" />
          {carrier.region}
        </div>

        <div className="flex items-center gap-2">
          <LinkIcon className="h-4 w-4 text-orange" />
          <a className="text-orange hover:underline" href="#">
            www.{carrier.id}.com
          </a>
        </div>
      </div>

      <TrackingBox carrierName={carrier.name} />

      {/* ABOUT + SIDEBAR — asymmetric two-column, prose on the left, meta sidebar on the right */}
      <section className="mx-auto max-w-[1160px] px-6 py-16">
        <div className="grid gap-10 md:grid-cols-[1fr_280px]">
          <div>
            <h2 className="text-2xl font-extrabold text-navy md:text-3xl">
              About {carrier.name}
            </h2>
            <p className="mt-4 leading-relaxed text-slate">
              {carrier.name} is a {CATEGORY_LABELS[carrier.category].toLowerCase()} carrier based
              in {carrier.country}, operating across the {carrier.region} region. Most shoppers
              encounter {carrier.name} when buying from local sellers or marketplaces that ship
              out of the region, and on international orders handed off from a partner network
              at the border.
            </p>
            <p className="mt-3 leading-relaxed text-slate">
              {carrier.description}
            </p>
          </div>

          <aside className="md:border-l md:border-border md:pl-8">
            <dl className="flex flex-col gap-4 text-sm">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-muted">Country</dt>
                <dd className="mt-1 font-semibold text-navy">{carrier.country}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-muted">Region</dt>
                <dd className="mt-1 font-semibold text-navy">{carrier.region}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-muted">Category</dt>
                <dd className="mt-1 font-semibold text-navy">{CATEGORY_LABELS[carrier.category]}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-muted">Website</dt>
                <dd className="mt-1 inline-flex items-center gap-1.5">
                  <LinkIcon className="h-3.5 w-3.5 text-orange" />
                  <a className="font-semibold text-orange hover:underline" href="#">
                    www.{carrier.id}.com
                  </a>
                </dd>
              </div>
            </dl>
          </aside>
        </div>
      </section>

      {/* HOW TO TRACK — two prose columns, no card chrome, divider down the middle */}
      <section className="border-y border-border bg-bg">
        <div className="mx-auto max-w-[1160px] px-6 py-16">
          <h2 className="text-2xl font-extrabold text-navy md:text-3xl">
            Two ways to track {carrier.name}
          </h2>
          <p className="mt-3 max-w-2xl text-muted">
            Either method works. Parceler is faster when you order from multiple carriers and
            want one timeline for everything.
          </p>

          <div className="mt-10 grid gap-10 md:grid-cols-2 md:divide-x md:divide-border">
            <div className="md:pr-10">
              <div className="text-xs font-bold uppercase tracking-wider text-muted">
                Option A · Carrier site
              </div>
              <h3 className="mt-2 text-lg font-bold text-navy">
                Track on {carrier.name}.com
              </h3>
              <ol className="mt-5 flex flex-col gap-3 text-sm leading-6 text-slate">
                <li>
                  <span className="font-semibold text-navy">1.</span> Visit{' '}
                  <a className="text-orange hover:underline" href="#">
                    www.{carrier.id}.com
                  </a>{' '}
                  and find the &quot;Track&quot; or &quot;Track &amp; Trace&quot; box.
                </li>
                <li>
                  <span className="font-semibold text-navy">2.</span> Paste your tracking number
                  exactly as it appears on your shipping confirmation.
                </li>
                <li>
                  <span className="font-semibold text-navy">3.</span> Submit and review the
                  status history. Refresh manually for new updates.
                </li>
              </ol>
            </div>

            <div className="md:pl-10">
              <div className="text-xs font-bold uppercase tracking-wider text-orange">
                Option B · Parceler (recommended)
              </div>
              <h3 className="mt-2 text-lg font-bold text-navy">Track on Parceler</h3>
              <ol className="mt-5 flex flex-col gap-3 text-sm leading-6 text-slate">
                <li>
                  <span className="font-semibold text-navy">1.</span> Paste your {carrier.name}{' '}
                  number above. No sign-up.
                </li>
                <li>
                  <span className="font-semibold text-navy">2.</span> Parceler auto-detects the
                  carrier — no dropdown to pick from.
                </li>
                <li>
                  <span className="font-semibold text-navy">3.</span> See every scan event,
                  location, and timestamp on a single timeline.
                </li>
                <li>
                  <span className="font-semibold text-navy">4.</span> Optionally subscribe to
                  push or email alerts for status changes.
                </li>
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* COMPARISON TABLE — replaces dual shoppers/sellers cards */}
      <section className="mx-auto max-w-[1160px] px-6 py-20">
        <div className="grid gap-10 md:grid-cols-[1fr_1.4fr] md:items-start">
          <div className="md:sticky md:top-24">
            <div className="text-xs font-bold uppercase tracking-wider text-orange">
              Side by side
            </div>
            <h2 className="mt-2 text-2xl font-extrabold text-navy md:text-3xl">
              Parceler vs. {carrier.name}&apos;s native tracking
            </h2>
            <p className="mt-3 text-muted">
              The carrier&apos;s own site shows the data they own. Parceler unifies every leg —
              including the partner handoff at the border — and adds tools the carrier
              doesn&apos;t.
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-border">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-bg text-left text-xs font-bold uppercase tracking-wider text-muted">
                  <th className="px-5 py-3 font-bold">Feature</th>
                  <th className="px-5 py-3 font-bold text-orange">Parceler</th>
                  <th className="px-5 py-3 font-bold">{carrier.name}</th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON_ROWS.map((row, i) => (
                  <tr
                    key={row.label}
                    className={i < COMPARISON_ROWS.length - 1 ? 'border-b border-border' : ''}
                  >
                    <td className="px-5 py-3 font-medium text-navy">{row.label}</td>
                    <td className="px-5 py-3">
                      <ComparisonCell value={row.parceler} accent />
                    </td>
                    <td className="px-5 py-3">
                      <ComparisonCell value={row.carrier} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* WHY PARCELER — inline list, no card grid */}
      <section className="border-t border-border bg-bg py-16">
        <div className="mx-auto max-w-[1160px] px-6">
          <div className="text-xs font-bold uppercase tracking-wider text-orange">
            Why Parceler
          </div>
          <h2 className="mt-2 max-w-2xl text-2xl font-extrabold text-navy md:text-3xl">
            What you get when you track {carrier.name} here
          </h2>

          <ul className="mt-8 grid gap-x-10 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURE_BULLETS.map((line) => (
              <li key={line} className="flex items-start gap-3 text-sm leading-6 text-slate">
                <CheckIcon className="mt-1 h-4 w-4 shrink-0 text-orange" strokeWidth="3" />
                {line}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CONTACT — inline list, not 3 cards */}
      <section className="mx-auto max-w-[1160px] px-6 py-20">
        <h2 className="text-2xl font-extrabold text-navy md:text-3xl">
          Contacting {carrier.name}
        </h2>
        <p className="mt-3 max-w-2xl text-muted">
          Parceler doesn&apos;t operate {carrier.name}&apos;s delivery network — questions about
          a specific parcel need to go to them directly.
        </p>

        <dl className="mt-8 grid gap-x-12 gap-y-6 md:grid-cols-3">
          <div className="flex gap-4">
            <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-orange-light text-orange">
              <GlobeIcon className="h-4 w-4" />
            </span>
            <div>
              <dt className="font-semibold text-navy">Support site</dt>
              <dd className="mt-1 text-sm leading-6 text-muted">
                <a className="text-orange hover:underline" href="#">
                  www.{carrier.id}.com/contact
                </a>{' '}
                — forms, claims, self-service.
              </dd>
            </div>
          </div>

          <div className="flex gap-4">
            <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-orange-light text-orange">
              <MessageCircleIcon className="h-4 w-4" strokeWidth="2" />
            </span>
            <div>
              <dt className="font-semibold text-navy">Live chat</dt>
              <dd className="mt-1 text-sm leading-6 text-muted">
                Widget on most {carrier.name} pages during local business hours.
              </dd>
            </div>
          </div>

          <div className="flex gap-4">
            <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-orange-light text-orange">
              <PhoneIcon className="h-4 w-4" />
            </span>
            <div>
              <dt className="font-semibold text-navy">Phone</dt>
              <dd className="mt-1 text-sm leading-6 text-muted">
                Country-specific helplines for {carrier.country} and {carrier.region}.
              </dd>
            </div>
          </div>
        </dl>
      </section>

      {/* MARKETPLACES — quiet inline strip, no section heading */}
      <section className="border-y border-border bg-bg py-10">
        <div className="mx-auto flex max-w-[1160px] flex-wrap items-center justify-center gap-x-3 gap-y-2 px-6 text-sm text-muted">
          <span className="font-semibold text-slate">Trusted on orders from</span>
          {MARKETPLACES.map((m, i) => (
            <span key={m} className="flex items-center gap-3">
              <span className="font-medium text-slate">{m}</span>
              {i < MARKETPLACES.length - 1 && <span className="text-border">·</span>}
            </span>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-[860px] px-6 py-20">
        <SectionHeader
          tag="FAQ"
          title={`${carrier.name} tracking — questions answered`}
          tagIcon={<HelpCircleIcon className="h-3.5 w-3.5" strokeWidth="2.5" />}
        />
        <CarrierFAQ items={faqItems} />
      </section>

      {/* RELATED — tighter list, no card chrome */}
      {related.length > 0 && (
        <section className="border-t border-border bg-bg py-16">
          <div className="mx-auto max-w-[1160px] px-6">
            <div className="flex items-end justify-between gap-6">
              <h2 className="text-2xl font-extrabold text-navy">
                Other {CATEGORY_LABELS[carrier.category].toLowerCase()} carriers
              </h2>
              <Link
                href="/carriers"
                className="hidden text-sm font-semibold text-orange hover:underline sm:inline"
              >
                All carriers →
              </Link>
            </div>

            <div className="mt-8 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((c) => {
                const svgLogo = LOGO_MAP[c.id]
                return (
                  <Link
                    key={c.id}
                    href={`/carriers/${c.id}`}
                    className="flex items-center gap-3 rounded-lg px-3 py-3 no-underline transition hover:bg-white"
                  >
                    {svgLogo ? (
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white p-1.5 shadow-sm">
                        {svgLogo}
                      </div>
                    ) : (
                      <div
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-sm font-bold"
                        style={{
                          background: c.color,
                          color: isLightColor(c.color) ? '#0F172A' : '#fff',
                        }}
                      >
                        {getInitials(c.name)}
                      </div>
                    )}
                    <div className="min-w-0">
                      <div className="truncate font-semibold text-navy">{c.name}</div>
                      <div className="truncate text-xs text-muted">{c.country}</div>
                    </div>
                  </Link>
                )
              })}
            </div>
          </div>
        </section>
      )}
    </main>
  )
}

function ComparisonCell({ value, accent = false }: { value: string; accent?: boolean }) {
  if (value === 'yes') {
    return (
      <span
        className={`inline-flex items-center gap-1.5 font-semibold ${accent ? 'text-orange' : 'text-green'}`}
      >
        <CheckIcon className="h-4 w-4" strokeWidth="2.5" />
        Yes
      </span>
    )
  }
  if (value === 'no') {
    return (
      <span className="inline-flex items-center gap-1.5 text-muted">
        <span className="inline-block h-[2px] w-3 rounded bg-muted" />
        No
      </span>
    )
  }
  return <span className="text-muted">{value}</span>
}
