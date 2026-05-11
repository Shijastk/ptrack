// app/tracking/TrackingPage.tsx
'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useMemo, useState } from 'react'
import { CarrierModal } from '@/components/sections/CarrierModal'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { Logo } from '@/components/ui/Logo'
import { allCarriers, type Carrier } from '@/data/carriers'
import { cn } from '@/lib/utils'
import {
  SearchIcon,
  TruckIcon,
  CheckIcon,
  DotIcon,
  ClockHandsIcon,
  MapPinIcon,
  PackageIcon,
  LinkIcon,
  CopyIcon,
  ShareIcon,
  HomeSimpleIcon,
  PhoneIcon,
} from '@/components/ui/Icons'

const trackingNumber = 'PRCL-9384-5721'

const timeline = [
  {
    date: 'May 06',
    time: '10:42 AM',
    event: 'Out for delivery',
    location: 'Bengaluru, KA',
    carrier: 'Delhivery',
    current: true,
  },
  {
    date: 'May 06',
    time: '07:18 AM',
    event: 'Arrived at local delivery station',
    location: 'Bengaluru Sort Center',
    carrier: 'Delhivery',
  },
  {
    date: 'May 05',
    time: '08:55 PM',
    event: 'Departed regional hub',
    location: 'Hyderabad, TS',
    carrier: 'Delhivery',
  },
  {
    date: 'May 04',
    time: '03:16 PM',
    event: 'Package picked up',
    location: 'Mumbai, MH',
    carrier: 'Delhivery',
  },
]

const steps = ['Picked up', 'In transit', 'Out for delivery', 'Delivered']

export const TrackingPage = () => {
  const router = useRouter()
  const [navTracking, setNavTracking] = useState('')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedCarrier, setSelectedCarrier] = useState<Carrier | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [toast, setToast] = useState('')

  const filteredCarriers = useMemo(
    () =>
      allCarriers.filter((carrier) =>
        carrier.name.toLowerCase().includes(searchQuery.toLowerCase()),
      ),
    [searchQuery],
  )

  const shareUrl = `https://parcelerapp.com/tracking?number=${encodeURIComponent(trackingNumber)}`

  const showToast = (message: string) => {
    setToast(message)
    window.setTimeout(() => setToast(''), 1800)
  }

  const openCarrierModal = () => {
    if (!navTracking.trim()) {
      showToast('Enter a tracking number first')
      return
    }
    setIsModalOpen(true)
  }

  const closeCarrierModal = () => {
    setIsModalOpen(false)
    setSelectedCarrier(null)
    setSearchQuery('')
  }

  const trackSelectedCarrier = () => {
    if (!selectedCarrier) return
    closeCarrierModal()
    const params = new URLSearchParams({
      number: navTracking,
      carrier: selectedCarrier.id,
    })
    router.push(`/tracking?${params.toString()}`)
  }

  const copyShareUrl = async () => {
    await navigator.clipboard.writeText(shareUrl)
    showToast('Tracking link copied')
  }

  return (
    <div className="min-h-full bg-bg text-navy">
      {/* Tracking page navbar */}
      <nav
        className="sticky top-0 z-sticky border-b border-border bg-white/95 backdrop-blur-[12px]"
        role="navigation"
        aria-label="Tracking navigation"
      >
        <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-4 px-6 max-[600px]:px-4">
          <Logo />

          <div
            className="flex w-full max-w-[540px] flex-1 gap-2 max-[900px]:hidden"
            role="search"
          >
            <Input
              type="text"
              placeholder="Track another number..."
              aria-label="Tracking number"
              spellCheck="false"
              value={navTracking}
              onChange={(e) => setNavTracking(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') openCarrierModal()
              }}
              className="bg-bg py-2 text-[13.5px]"
            />
            <Button onClick={openCarrierModal} size="sm">
              <SearchIcon width={14} height={14} strokeWidth="2.5" />
              Track
            </Button>
          </div>

          <Link
            href="/"
            className="inline-flex shrink-0 items-center gap-2 rounded-[10px] border border-border bg-transparent px-4 py-2 text-[13px] font-semibold text-slate transition-colors hover:border-orange hover:text-orange"
          >
            <HomeSimpleIcon width={14} height={14} strokeWidth="2.5" />
            Home
          </Link>
        </div>

        {/* Mobile search row */}
        <div
          className="border-t border-border px-4 py-2.5 min-[901px]:hidden"
          role="search"
        >
          <div className="flex gap-2">
            <Input
              type="text"
              placeholder="Track another number..."
              aria-label="Tracking number"
              spellCheck="false"
              value={navTracking}
              onChange={(e) => setNavTracking(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') openCarrierModal()
              }}
              className="bg-bg py-2 text-[13.5px]"
            />
            <Button onClick={openCarrierModal} size="sm">
              <SearchIcon width={14} height={14} strokeWidth="2.5" />
              Track
            </Button>
          </div>
        </div>
      </nav>

      {/* Breadcrumb */}
      <div
        className="border-b border-border bg-white px-6 py-3"
        aria-label="Breadcrumb"
      >
        <div className="mx-auto flex max-w-[1200px] items-center gap-2 text-[13px] text-muted">
          <Link href="/" className="no-underline hover:text-orange">
            Home
          </Link>
          <span>›</span>
          <Link href="/" className="no-underline hover:text-orange">
            Track Parcel
          </Link>
          <span>›</span>
          <strong className="font-bold text-navy">{trackingNumber}</strong>
        </div>
      </div>

      <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-start gap-7 px-6 pb-16 pt-8 lg:grid-cols-[minmax(0,1fr)_360px]">
        {/* Main column */}
        <section className="min-w-0" aria-label="Tracking timeline">
          {/* Status banner */}
          <div className="mb-6 flex flex-col items-start gap-5 rounded-[20px] border border-[#FED7AA] bg-orange-light p-6 sm:flex-row sm:items-center sm:p-7">
            <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-full bg-orange text-white" style={{ width: 52, height: 52 }}>
              <TruckIcon width={20} height={20} strokeWidth="2.5" />
            </div>
            <div className="flex-1">
              <div className="mb-[3px] text-[11px] font-extrabold uppercase tracking-wider text-orange">
                Out for delivery
              </div>
              <h1 className="text-lg font-extrabold leading-tight text-navy">
                Your parcel is arriving today
              </h1>
              <p className="mt-1 text-[13.5px] text-muted">
                Latest update from Delhivery at 10:42 AM in Bengaluru, KA.
              </p>
            </div>
            <div className="hidden shrink-0 text-right sm:ml-auto sm:block">
              <span className="block text-[11px] font-medium text-muted">
                Estimated delivery
              </span>
              <strong className="block text-[15px] text-navy">
                Today, 6:00 PM
              </strong>
            </div>
          </div>

          {/* Progress card */}
          <div className="relative mb-6 flex items-start rounded-[20px] border border-border bg-white px-3 py-5 sm:px-7 sm:py-6">
            <div className="absolute left-11 right-11 top-[35px] h-0.5 bg-border sm:left-16 sm:right-16 sm:top-[39px]">
              <div className="h-full w-[66%] bg-green" />
            </div>
            {steps.map((step, index) => {
              const done = index < 2
              const active = index === 2
              return (
                <div
                  key={step}
                  className="relative z-[1] flex flex-1 flex-col items-center gap-2 text-center"
                >
                  <span
                    className={cn(
                      'flex h-8 w-8 items-center justify-center rounded-full border-2 border-border bg-white text-border',
                      done && 'border-green bg-green text-white',
                      active &&
                        'border-orange bg-orange text-white shadow-[0_0_0_4px_rgba(249,115,22,.2)]',
                    )}
                  >
                    {done ? (
                      <CheckIcon width={14} height={14} strokeWidth="3" />
                    ) : active ? (
                      <TruckIcon width={20} height={20} strokeWidth="2.5" />
                    ) : (
                      <DotIcon width={14} height={14} />
                    )}
                  </span>
                  <p
                    className={cn(
                      'text-[10px] font-bold text-muted sm:text-[11.5px]',
                      (done || active) && 'text-navy',
                    )}
                  >
                    {step}
                  </p>
                </div>
              )
            })}
          </div>

          {/* Timeline card */}
          <div className="overflow-hidden rounded-[20px] border border-border bg-white">
            <div className="flex items-center justify-between border-b border-border px-6 pb-4 pt-5">
              <h2 className="flex items-center gap-2 text-[15px] font-extrabold text-navy">
                <span className="text-orange">
                  <ClockHandsIcon width={17} height={17} strokeWidth="2.5" />
                </span>
                Shipment timeline
              </h2>
              <span className="rounded-full border border-border bg-bg px-2.5 py-[3px] text-xs font-bold text-muted">
                {timeline.length} updates
              </span>
            </div>

            <div>
              {timeline.map((item, index) => {
                const first = index === 0
                const last = index === timeline.length - 1
                return (
                  <article
                    key={`${item.date}-${item.time}-${item.event}`}
                    className="grid grid-cols-[80px_minmax(0,1fr)]"
                  >
                    <div className="flex flex-col items-end whitespace-nowrap py-5 pl-4 text-[11px] text-muted sm:pl-6">
                      <strong>{item.date}</strong>
                      <span>{item.time}</span>
                    </div>
                    <div
                      className={cn(
                        'relative ml-3 border-l-2 border-border py-5 pl-5 pr-4 sm:ml-4 sm:px-6',
                        last && 'border-l-transparent',
                      )}
                    >
                      <span
                        className={cn(
                          'absolute -left-[9px] top-6 h-4 w-4 rounded-full border-2 border-border bg-white',
                          first &&
                            'border-orange bg-orange shadow-[0_0_0_3px_rgba(249,115,22,.2)]',
                        )}
                      />
                      <div>
                        <div className="mb-1 inline-flex items-center rounded border border-border bg-bg px-2 py-0.5 text-[10px] font-extrabold text-slate">
                          {item.carrier}
                        </div>
                        <h3
                          className={cn(
                            'mb-[3px] text-sm font-extrabold text-navy',
                            first && 'text-orange',
                          )}
                        >
                          {item.event}
                        </h3>
                        <p className="flex items-center gap-1 text-[12.5px] text-muted">
                          <MapPinIcon width={13} height={13} strokeWidth="2.5" />
                          {item.location}
                        </p>
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>
          </div>
        </section>

        {/* Sidebar */}
        <aside
          className="order-first flex flex-col gap-5 lg:order-none"
          aria-label="Shipment details"
        >
          <SidebarCard title="Shipment Details" icon={<PackageIcon width={15} height={15} strokeWidth="2.5" />}>
            <Detail label="Tracking number" value={trackingNumber} />
            <Detail label="Carrier" value="Delhivery" />
            <Detail label="Service" value="Standard parcel" />
            <Detail label="Origin" value="Mumbai, MH" />
            <Detail label="Destination" value="Bengaluru, KA" />
          </SidebarCard>

          <SidebarCard title="Tracking Link" icon={<LinkIcon width={15} height={15} strokeWidth="2.5" />}>
            <div className="flex gap-2 px-5 pt-4">
              <input
                value={shareUrl}
                readOnly
                aria-label="Shareable tracking link"
                className="min-w-0 flex-1 rounded-lg border border-border bg-bg px-3 py-2 text-xs text-muted outline-none"
              />
              <button
                onClick={copyShareUrl}
                aria-label="Copy tracking link"
                className="flex h-[34px] w-[34px] items-center justify-center rounded-lg border border-border bg-white text-muted transition-colors hover:border-orange hover:text-orange"
              >
                <CopyIcon width={14} height={14} strokeWidth="2.5" />
              </button>
            </div>
            <p className="px-5 pb-4 pt-1.5 text-[11.5px] text-muted">
              Share this link for live delivery updates.
            </p>
          </SidebarCard>

          <SidebarCard title="Share" icon={<ShareIcon width={15} height={15} strokeWidth="2.5" />}>
            <div className="grid grid-cols-3 gap-2 px-5 pb-5 pt-3">
              <ShareIconButton
                href={`https://wa.me/?text=${encodeURIComponent(shareUrl)}`}
                label="Share on WhatsApp"
                hoverColor="#25d366"
                icon={<WhatsAppGlyph />}
              />
              <ShareIconButton
                href={`https://t.me/share/url?url=${encodeURIComponent(shareUrl)}`}
                label="Share on Telegram"
                hoverColor="#229ed9"
                icon={<TelegramGlyph />}
              />
              <ShareIconButton
                as="button"
                onClick={copyShareUrl}
                label="Copy link"
                hoverColor="#F97316"
                icon={<CopyIcon width={18} height={18} strokeWidth="2.5" />}
              />
            </div>
          </SidebarCard>

          <Link
            href="/"
            className="group flex items-center gap-3.5 rounded-[20px] bg-navy p-4 no-underline transition-all duration-200 hover:-translate-y-px hover:bg-slate hover:shadow-[0_12px_32px_-8px_rgba(15,23,42,0.45)]"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange text-white transition-transform duration-200 group-hover:scale-105">
              <PhoneIcon width={22} height={22} strokeWidth="2.5" />
            </span>
            <span className="min-w-0 flex-1">
              <small className="block text-[11px] font-medium text-[#94a3b8]">
                Get faster updates
              </small>
              <strong className="block text-sm font-extrabold text-white">
                Download Parceler
              </strong>
            </span>
            <span
              aria-hidden
              className="text-orange opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 -translate-x-1"
            >
              →
            </span>
          </Link>
        </aside>
      </div>

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-6 left-1/2 z-[9999] -translate-x-1/2 whitespace-nowrap rounded-[10px] bg-navy px-5 py-3 text-[13.5px] font-bold text-white shadow-[0_12px_40px_rgba(0,0,0,.12)]">
          {toast}
        </div>
      )}

      <CarrierModal
        isOpen={isModalOpen}
        trackingNumber={navTracking}
        selectedCarrier={selectedCarrier}
        searchQuery={searchQuery}
        onClose={closeCarrierModal}
        onSelectCarrier={setSelectedCarrier}
        onSearchChange={setSearchQuery}
        filteredCarriers={filteredCarriers}
        onTrack={trackSelectedCarrier}
      />
    </div>
  )
}

const SidebarCard = ({
  title,
  icon,
  children,
}: {
  title: string
  icon: React.ReactNode
  children: React.ReactNode
}) => (
  <section className="overflow-hidden rounded-[20px] border border-border bg-white">
    <h2 className="flex items-center gap-2 border-b border-border px-5 py-4 text-[13px] font-extrabold text-navy">
      <span className="text-orange">{icon}</span>
      {title}
    </h2>
    {children}
  </section>
)

const Detail = ({ label, value }: { label: string; value: string }) => (
  <div className="flex items-start justify-between gap-3 border-b border-bg px-5 py-3 last:border-b-0">
    <span className="shrink-0 text-[12.5px] text-muted">{label}</span>
    <strong className="break-words text-right text-[13px]">{value}</strong>
  </div>
)

type ShareIconButtonProps = {
  label: string
  hoverColor: string
  icon: React.ReactNode
} & (
  | { as?: 'a'; href: string; onClick?: never }
  | { as: 'button'; onClick: () => void; href?: never }
)

const ShareIconButton = ({ label, hoverColor, icon, ...rest }: ShareIconButtonProps) => {
  const className = cn(
    'group flex h-11 items-center justify-center rounded-[10px] border border-border bg-white text-slate no-underline outline-none transition-colors duration-150',
    'hover:border-transparent hover:text-white focus-visible:border-transparent focus-visible:text-white focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-white',
  )
  const style = { ['--hover-bg' as string]: hoverColor } as React.CSSProperties
  const content = (
    <span className="flex h-5 w-5 items-center justify-center transition-transform duration-150 group-hover:scale-110">
      {icon}
    </span>
  )

  if (rest.as === 'button') {
    return (
      <button
        type="button"
        aria-label={label}
        onClick={rest.onClick}
        style={style}
        className={cn(className, 'hover:bg-[var(--hover-bg)] focus-visible:bg-[var(--hover-bg)]')}
      >
        {content}
      </button>
    )
  }
  return (
    <a
      href={rest.href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      style={style}
      className={cn(className, 'hover:bg-[var(--hover-bg)] focus-visible:bg-[var(--hover-bg)]')}
    >
      {content}
    </a>
  )
}

const WhatsAppGlyph = () => (
  <svg viewBox="0 0 24 24" width={18} height={18} fill="currentColor" aria-hidden>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.71.306 1.263.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.247-.694.247-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12.05 21.785h-.004a9.87 9.87 0 0 1-5.031-1.378l-.36-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884a9.83 9.83 0 0 1 6.99 2.898 9.83 9.83 0 0 1 2.892 6.994c-.003 5.45-4.437 9.884-9.887 9.884zm8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.336 11.893-11.893a11.82 11.82 0 0 0-3.48-8.413z" />
  </svg>
)

const TelegramGlyph = () => (
  <svg viewBox="0 0 24 24" width={18} height={18} fill="currentColor" aria-hidden>
    <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.464.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
  </svg>
)

