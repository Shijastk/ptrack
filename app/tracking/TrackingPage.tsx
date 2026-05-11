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
            <div className="flex flex-col gap-2 px-5 pb-5 pt-3">
              <ShareButton
                href={`https://wa.me/?text=${encodeURIComponent(shareUrl)}`}
                bg="bg-[#25d366]"
                label="WhatsApp"
              />
              <ShareButton
                href={`https://t.me/share/url?url=${encodeURIComponent(shareUrl)}`}
                bg="bg-[#229ed9]"
                label="Telegram"
              />
              <button
                onClick={copyShareUrl}
                className="flex items-center justify-between rounded-[10px] bg-slate px-4 py-2.5 text-[13px] font-bold text-white transition-all duration-200 hover:translate-x-0.5 hover:opacity-90"
              >
                Copy link <span>→</span>
              </button>
            </div>
          </SidebarCard>

          <Link
            href="/"
            className="flex items-center gap-3.5 rounded-[20px] bg-navy p-5 no-underline transition-colors hover:bg-slate"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange text-white">
              <PhoneIcon width={22} height={22} strokeWidth="2.5" />
            </span>
            <span>
              <small className="block text-[11px] font-medium text-[#94a3b8]">
                Get faster updates
              </small>
              <strong className="block text-sm font-extrabold text-white">
                Download Parceler
              </strong>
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

const ShareButton = ({
  href,
  bg,
  label,
}: {
  href: string
  bg: string
  label: string
}) => (
  <a
    href={href}
    target="_blank"
    rel="noreferrer"
    className={cn(
      'flex items-center justify-between rounded-[10px] px-4 py-2.5 text-[13px] font-bold text-white no-underline transition-all duration-200 hover:translate-x-0.5 hover:opacity-90',
      bg,
    )}
  >
    {label} <span>→</span>
  </a>
)

