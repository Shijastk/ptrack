import { ReactNode } from 'react'
import Image from 'next/image'
import {
  Package,
  CheckCircle2,
  Search,
  Sparkles,
  ShoppingBag,
} from 'lucide-react'
import { BrandLogo } from '@/components/ui/BrandLogo'

const CARRIER_LOGOS = {
  ups: 'https://res.17track.net/asset/carrier/logo/120x120/100002.png',
  fedex: 'https://res.17track.net/asset/carrier/logo/120x120/100003.png',
  dhl: 'https://res.17track.net/asset/carrier/logo/120x120/100001.png',
  royalMail: 'https://res.17track.net/asset/carrier/logo/120x120/11031.png',
  delhivery: 'https://res.17track.net/asset/carrier/logo/120x120/100060.png',
  bluedart: 'https://res.17track.net/asset/carrier/logo/120x120/100055.png',
} as const

const CarrierLogo = ({
  src,
  alt,
  size = 24,
}: {
  src: string
  alt: string
  size?: number
}) => (
  <div
    className="flex items-center justify-center overflow-hidden rounded-md border border-border/60 bg-white"
    style={{ height: size, width: size }}
  >
    <Image
      src={src}
      alt={alt}
      width={size}
      height={size}
      unoptimized
      className="h-full w-full object-contain p-0.5"
    />
  </div>
)

const Chip = ({ children }: { children: ReactNode }) => (
  <span className="inline-flex items-center rounded-full border border-border bg-white px-3.5 py-1.5 text-[12.5px] font-medium text-slate shadow-xs">
    {children}
  </span>
)

const Card = ({
  mockup,
  title,
  body,
  chips,
  className = '',
}: {
  mockup: ReactNode
  title: string
  body: string
  chips: string[]
  className?: string
}) => (
  <article
    className={`flex flex-col rounded-[20px] border border-border bg-white p-6 ${className}`}
  >
    <div className="relative flex h-[230px] items-center justify-center overflow-hidden rounded-[14px] bg-gray-50 ring-1 ring-inset ring-gray-100">
      {/* subtle grid */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.55]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(26,31,54,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(26,31,54,0.04) 1px, transparent 1px)',
          backgroundSize: '22px 22px',
        }}
      />
      <div className="relative">{mockup}</div>
    </div>

    <h3 className="mt-7 text-[22px] font-semibold tracking-[-0.015em] text-navy">
      {title}
    </h3>
    <p className="mt-3 text-[14.5px] leading-relaxed text-muted">{body}</p>

    <div className="mt-6 flex flex-wrap gap-2">
      {chips.map((c) => (
        <Chip key={c}>{c}</Chip>
      ))}
    </div>
  </article>
)

// ─── Mockups ────────────────────────────────────────────────────────────────

const TimelineMockup = () => (
  <div className="w-[260px] rounded-xl bg-white p-4 shadow-md ring-1 ring-gray-100">
    <div className="flex items-center gap-2">
      <div className="flex h-7 w-7 items-center justify-center rounded-md bg-orange-light text-orange">
        <Package className="h-4 w-4" strokeWidth={2} />
      </div>
      <div className="flex-1">
        <div className="text-[11px] font-semibold text-navy">
          DHL · 4291 8830 22
        </div>
        <div className="text-[10px] text-muted">Arriving today</div>
      </div>
      <span className="rounded-full bg-green-bg px-2 py-0.5 text-[9.5px] font-semibold text-green">
        Live
      </span>
    </div>

    <div className="mt-4 space-y-2.5">
      {[
        { label: 'Picked up', time: 'Mon', done: true },
        { label: 'At hub · Frankfurt', time: 'Tue', done: true },
        { label: 'Out for delivery', time: 'Now', done: false, active: true },
      ].map((s) => (
        <div key={s.label} className="flex items-center gap-2.5">
          <div
            className={`flex h-4 w-4 items-center justify-center rounded-full ${
              s.done
                ? 'bg-orange text-white'
                : s.active
                  ? 'bg-orange-light ring-2 ring-orange'
                  : 'bg-gray-100'
            }`}
          >
            {s.done && <CheckCircle2 className="h-3 w-3" strokeWidth={3} />}
          </div>
          <div className="flex-1 text-[11px] font-medium text-navy">
            {s.label}
          </div>
          <div className="text-[10px] text-muted">{s.time}</div>
        </div>
      ))}
    </div>
  </div>
)

const AutoDetectMockup = () => (
  <div className="w-[260px] space-y-2">
    <div className="rounded-xl bg-white p-3 shadow-md ring-1 ring-gray-100">
      <div className="flex items-center gap-2 rounded-lg border border-border bg-gray-50 px-3 py-2">
        <Search className="h-3.5 w-3.5 text-muted" />
        <span className="font-mono text-[12px] font-semibold text-navy">
          1Z999AA10123456784
        </span>
        <span className="ml-auto h-3.5 w-px animate-pulse bg-navy" />
      </div>
    </div>

    <div className="rounded-xl border-[1.5px] border-orange/35 bg-orange-light/40 p-2.5">
      <div className="mb-1.5 flex items-center gap-1 px-1 text-[9px] font-bold uppercase tracking-[0.12em] text-orange">
        <span className="text-[10px] leading-none">⚡</span>
        Detected from tracking number
      </div>
      {[
        {
          name: 'UPS',
          country: 'United States',
          logo: CARRIER_LOGOS.ups,
          active: true,
        },
        {
          name: 'FedEx',
          country: 'United States',
          logo: CARRIER_LOGOS.fedex,
        },
      ].map((c) => (
        <div
          key={c.name}
          className={`mb-1.5 flex items-center gap-2 rounded-lg border-[1.5px] bg-white p-1.5 last:mb-0 ${
            c.active ? 'border-orange' : 'border-orange/30'
          }`}
        >
          <CarrierLogo src={c.logo} alt={`${c.name} logo`} size={24} />
          <div className="min-w-0 flex-1">
            <div className="text-[10.5px] font-semibold leading-tight text-navy">
              {c.name}
            </div>
            <div className="text-[9px] text-muted">{c.country}</div>
          </div>
          <span
            className={`flex h-3.5 w-3.5 items-center justify-center rounded-full border-[1.5px] ${
              c.active
                ? 'border-orange bg-orange text-white'
                : 'border-border bg-white'
            }`}
          >
            {c.active && (
              <CheckCircle2 className="h-2 w-2" strokeWidth={4} />
            )}
          </span>
        </div>
      ))}
    </div>
  </div>
)

const CarriersMockup = () => {
  // Two concentric orbits — inner ring of 3, outer ring of 5 — with carrier
  // logos pinned at fixed angles so the layout stays stable across renders.
  const inner = [
    { logo: CARRIER_LOGOS.dhl, alt: 'DHL', angle: -90 },
    { logo: CARRIER_LOGOS.fedex, alt: 'FedEx', angle: 30 },
    { logo: CARRIER_LOGOS.ups, alt: 'UPS', angle: 150 },
  ]
  // Outer 3 are offset by 60° from inner so they sit between, not behind, the
  // inner logos — keeps the ring visually balanced.
  const outer = [
    { logo: CARRIER_LOGOS.royalMail, alt: 'Royal Mail', angle: -30 },
    { logo: CARRIER_LOGOS.delhivery, alt: 'Delhivery', angle: 90 },
    { logo: CARRIER_LOGOS.bluedart, alt: 'Bluedart', angle: -150 },
  ]
  const INNER_R = 52
  const OUTER_R = 95

  return (
    <div className="relative h-[230px] w-[260px]">
      {/* concentric orbit rings */}
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-teal-400/30"
        style={{ height: INNER_R * 2, width: INNER_R * 2 }}
      />
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-teal-400/20"
        style={{ height: OUTER_R * 2, width: OUTER_R * 2 }}
      />

      {/* center — Parceler app logo */}
      <div className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center overflow-hidden rounded-[18px] bg-white shadow-md ring-1 ring-gray-100">
        <Image
          src="/logo.png"
          alt="Parceler"
          width={64}
          height={64}
          className="h-full w-full object-contain"
        />
      </div>

      {/* inner orbit logos */}
      {inner.map((c, i) => {
        const rad = (c.angle * Math.PI) / 180
        const x = Math.cos(rad) * INNER_R
        const y = Math.sin(rad) * INNER_R
        return (
          <div
            key={`inner-${i}`}
            className="absolute left-1/2 top-1/2 flex h-8 w-8 items-center justify-center overflow-hidden rounded-lg bg-white shadow-sm ring-1 ring-gray-100"
            style={{
              transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`,
            }}
          >
            <Image
              src={c.logo}
              alt={`${c.alt} logo`}
              width={36}
              height={36}
              unoptimized
              className="h-full w-full object-contain p-0.5"
            />
          </div>
        )
      })}

      {/* outer orbit logos */}
      {outer.map((c, i) => {
        const rad = (c.angle * Math.PI) / 180
        const x = Math.cos(rad) * OUTER_R
        const y = Math.sin(rad) * OUTER_R
        return (
          <div
            key={`outer-${i}`}
            className="absolute left-1/2 top-1/2 flex h-9 w-9 items-center justify-center overflow-hidden rounded-lg bg-white shadow-sm ring-1 ring-gray-100"
            style={{
              transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`,
            }}
          >
            <Image
              src={c.logo}
              alt={`${c.alt} logo`}
              width={40}
              height={40}
              unoptimized
              className="h-full w-full object-contain p-0.5"
            />
          </div>
        )
      })}
    </div>
  )
}

const OrderMockup = () => (
  <div className="w-[260px] space-y-2">
    <div className="rounded-xl bg-white p-3 shadow-md ring-1 ring-gray-100">
      <div className="mb-2 flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-[0.12em] text-muted">
        <ShoppingBag className="h-3 w-3 text-orange" />
        Order number
      </div>
      <div className="flex items-center gap-2 rounded-lg border border-border bg-gray-50 px-3 py-2">
        <span className="font-mono text-[12px] font-semibold text-navy">
          112-7461823-5544214
        </span>
      </div>
    </div>
    <div className="rounded-xl border-[1.5px] border-orange/35 bg-orange-light/40 p-2.5">
      <div className="mb-1.5 flex items-center gap-1 px-1 text-[9px] font-bold uppercase tracking-[0.12em] text-orange">
        <span className="text-[10px] leading-none">⚡</span>
        Matched to your store
      </div>
      <div className="flex items-center gap-2 rounded-lg border-[1.5px] border-orange bg-white p-1.5">
        <div className="flex h-6 w-6 items-center justify-center overflow-hidden rounded-md border border-border/60 bg-white">
          <BrandLogo
            domain="amazon.com"
            name="Amazon"
            size={48}
            className="h-full w-full object-contain p-0.5"
          />
        </div>
        <div className="min-w-0 flex-1">
          <div className="text-[10.5px] font-semibold leading-tight text-navy">
            Amazon
          </div>
          <div className="text-[9px] text-muted">Marketplace order</div>
        </div>
        <span className="flex h-3.5 w-3.5 items-center justify-center rounded-full border-[1.5px] border-orange bg-orange text-white">
          <CheckCircle2 className="h-2 w-2" strokeWidth={4} />
        </span>
      </div>
    </div>
  </div>
)

const AppMockup = () => (
  <div className="relative">
    <div className="h-[230px] w-[130px] rounded-[28px] bg-navy p-1.5 shadow-lg">
      <div className="relative h-full w-full overflow-hidden rounded-[22px] bg-gradient-to-b from-gray-100 to-white">
        <div className="absolute left-1/2 top-1.5 h-2.5 w-12 -translate-x-1/2 rounded-full bg-navy" />
        <div className="px-2.5 pt-7">
          <div className="flex items-center gap-1.5">
            <div className="flex h-5 w-5 items-center justify-center overflow-hidden rounded-md bg-white ring-1 ring-gray-100">
              <Image
                src="/logo.png"
                alt="Parceler"
                width={32}
                height={32}
                className="h-full w-full object-contain"
              />
            </div>
            <div className="text-[9px] font-semibold uppercase tracking-wide text-navy">
              Parceler
            </div>
          </div>
          <div className="mt-2.5 rounded-lg bg-white p-2 ring-1 ring-gray-100">
            <div className="flex items-center gap-1.5">
              <CarrierLogo
                src={CARRIER_LOGOS.dhl}
                alt="DHL logo"
                size={16}
              />
              <div className="text-[8.5px] font-semibold text-navy">
                DHL · in transit
              </div>
            </div>
            <div className="mt-1 text-[8px] text-muted">Arriving today</div>
          </div>
          <div className="mt-1.5 rounded-lg bg-white p-2 ring-1 ring-gray-100">
            <div className="flex items-center gap-1.5">
              <CarrierLogo
                src={CARRIER_LOGOS.fedex}
                alt="FedEx logo"
                size={16}
              />
              <div className="text-[8.5px] font-semibold text-navy">
                FedEx · delivered
              </div>
            </div>
            <div className="mt-1 text-[8px] text-muted">Yesterday</div>
          </div>
        </div>
      </div>
    </div>
  </div>
)

// ─── Section ────────────────────────────────────────────────────────────────

export const FeatureShowcase = () => {
  return (
    <section
      id="features"
      aria-labelledby="showcase-title"
      className="relative bg-bg px-6 py-24"
    >
      <div className="mx-auto max-w-[1180px]">
        <div className="mx-auto max-w-[720px] text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-3 py-1 text-[11px] uppercase tracking-[0.14em] text-muted">
            <Sparkles className="h-3 w-3 text-orange" />
            Why Parceler
          </div>
          <h2
            id="showcase-title"
            className="mt-5 text-[34px] font-semibold leading-[1.05] tracking-[-0.025em] text-navy md:text-[46px]"
          >
            Built for the person
            <br />
            <span className="text-muted">waiting on the parcel.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-[560px] text-[15.5px] leading-relaxed text-muted">
            From the moment a label is printed to the knock at your door —
            every scan, every hub, every doorstep handoff. One quiet, beautiful
            place.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-5 md:grid-cols-3">
          <Card
            mockup={<TimelineMockup />}
            title="Every parcel, one timeline"
            body="Pickup, transit, customs, last mile — every checkpoint stitched into a single clean view. No more tab juggling."
            chips={['Live tracking', 'Status timeline']}
          />
          <Card
            mockup={<AutoDetectMockup />}
            title="Carrier auto-detect"
            body="Paste any tracking number — we instantly recognize the format and route it to the right carrier from 3,200+ supported."
            chips={['Smart match', 'AI-powered']}
          />
          <Card
            mockup={<CarriersMockup />}
            title="3,200+ carriers, one search"
            body="DHL, FedEx, UPS, Royal Mail, Delhivery, Aramex and thousands more — global, regional and last-mile, all in one place."
            chips={['Worldwide', 'One search']}
          />
        </div>

        <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
          <Card
            mockup={<OrderMockup />}
            title="Track by order number too"
            body="No tracking number yet? Drop in the order ID from your marketplace and we&rsquo;ll surface the parcel as soon as the label is scanned."
            chips={['Order ID', 'Marketplace orders']}
          />
          <Card
            mockup={<AppMockup />}
            title="Your parcels in your pocket"
            body="Open the Parceler app on iOS or Android and every parcel you&rsquo;ve ever tracked is waiting — neatly grouped, instantly searchable."
            chips={['iOS', 'Android', 'No sign-up']}
          />
        </div>
      </div>
    </section>
  )
}
