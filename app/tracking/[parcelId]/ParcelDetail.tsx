'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useMemo, useState } from 'react'
import { CarrierModal } from '@/components/sections/CarrierModal'
import { FullPageLoader } from '@/components/ui/FullPageLoader'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { Logo } from '@/components/ui/Logo'
import { allCarriers, type Carrier } from '@/features/carriers/data/carriers'
import {
  ALL_CARRIER_HAYSTACKS,
  matchHaystack,
  tokenizeQuery,
} from '@/features/carriers/utils/matchCarrier'
import {
  SearchIcon,
  TruckIcon,
  PackageIcon,
  LinkIcon,
  CopyIcon,
  ShareIcon,
  HomeSimpleIcon,
  PhoneIcon,
  CheckCircleIcon,
} from '@/components/ui/Icons'
import { useParcel } from '@/features/tracking/queries/useParcel'
import { useSyncParcel } from '@/features/tracking/queries/useSyncParcel'
import { useUpdateParcelCarrier } from '@/features/tracking/queries/useUpdateParcelCarrier'
import { useTrackingFlow } from '@/features/tracking/utils/flow'
import { UnregisteredBanner } from '@/features/tracking/utils/UnregisteredBanner'
import {
  locationLabel,
  statusHeadline,
  statusLabel,
} from '@/features/tracking/utils/timeline'
import {
  carrierSlugToCode,
  resolveCarrierName,
} from '@/features/tracking/utils/mapCarrier'
import {
  formatEstimatedDelivery,
  formatEventTime,
} from '@/lib/utils/formatDate'
import { ProgressCard } from '@/components/sections/tracking/ProgressCard'
import { RouteMap } from '@/components/sections/tracking/RouteMap'
import { Timeline } from '@/components/sections/tracking/Timeline'
import { LoadingPanel, ErrorPanel } from '@/components/sections/tracking/StatePanels'
import { SidebarCard, Detail } from '@/components/sections/tracking/SidebarCard'
import {
  ShareIconButton,
  WhatsAppGlyph,
  TelegramGlyph,
} from '@/components/sections/tracking/ShareButtons'
import { useComingSoonToast } from '@/components/ui/ComingSoonToast'


type ParcelDetailProps = { parcelId: string; shareUrl: string }

export const ParcelDetail = ({ parcelId, shareUrl }: ParcelDetailProps) => {
  const router = useRouter()
  const { data: parcel, isLoading, isError, error } = useParcel(parcelId)
  const sync = useSyncParcel(parcelId)
  const updateCarrier = useUpdateParcelCarrier(parcelId)
  const trackingFlow = useTrackingFlow()

  const [navTracking, setNavTracking] = useState('')
  const [isNavigatingToParcel, setIsNavigatingToParcel] = useState(false)
  const [isCarrierModalOpen, setIsCarrierModalOpen] = useState(false)
  const [carrierModalMode, setCarrierModalMode] = useState<
    'nav-search' | 'change-carrier'
  >('nav-search')
  const [selectedCarrier, setSelectedCarrier] = useState<Carrier | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [toast, setToast] = useState('')

  const filteredCarriers = useMemo(() => {
    const tokens = tokenizeQuery(searchQuery)
    if (tokens.length === 0) return allCarriers
    const matches: Carrier[] = []
    for (let i = 0; i < allCarriers.length; i++) {
      if (matchHaystack(ALL_CARRIER_HAYSTACKS[i], tokens)) {
        matches.push(allCarriers[i])
        if (matches.length >= 200) break
      }
    }
    return matches
  }, [searchQuery])

  const trackingNumber = parcel?.trackingNumber ?? ''
  const carrierDisplayName = resolveCarrierName(
    parcel?.carrierName,
    parcel?.carrierCode,
  )

  const showToast = (message: string) => {
    setToast(message)
    window.setTimeout(() => setToast(''), 1800)
  }

  const openCarrierModalForNavSearch = () => {
    if (!navTracking.trim()) {
      showToast('Enter a tracking number first')
      return
    }
    setCarrierModalMode('nav-search')
    setSelectedCarrier(null)
    setSearchQuery('')
    setIsCarrierModalOpen(true)
  }

  const openCarrierModalForChange = () => {
    setCarrierModalMode('change-carrier')
    setSelectedCarrier(null)
    setSearchQuery('')
    setIsCarrierModalOpen(true)
  }

  const closeCarrierModal = () => {
    setIsCarrierModalOpen(false)
    setSelectedCarrier(null)
    setSearchQuery('')
  }

  const onCarrierModalTrack = async () => {
    if (!selectedCarrier) return

    if (carrierModalMode === 'change-carrier') {
      const code = carrierSlugToCode(selectedCarrier.id)
      if (!code) {
        showToast('That carrier is not supported yet')
        return
      }
      try {
        await updateCarrier.mutateAsync(code)
        closeCarrierModal()
        showToast('Carrier updated')
      } catch {
        showToast('Could not change carrier')
      }
      return
    }

    closeCarrierModal()
    const result = await trackingFlow.submit({
      trackingNumber: navTracking,
      carrierSlug: selectedCarrier.id,
    })
    if (result.ok) {
      setIsNavigatingToParcel(true)
      return
    }
    showToast(result.message)
  }

  const copyShareUrl = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl)
      showToast('Tracking link copied')
    } catch {
      showToast('Could not copy link')
    }
  }

  const refreshParcel = async () => {
    try {
      await sync.mutateAsync()
      showToast('Refreshed')
    } catch {
      showToast('Could not refresh — try again')
    }
  }

    const { trigger: showComingSoon, ToastEl } = useComingSoonToast()
  const shareSection = (
    <>
      <SidebarCard
        title="Share"
        icon={<ShareIcon width={15} height={15} strokeWidth="2.5" />}
      >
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
    </>
  )

  return (
    <div className="min-h-full bg-bg text-navy">
      <nav
        className="sticky top-0 z-55 border-b border-border bg-white/95 backdrop-blur-[12px]"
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
                if (e.key === 'Enter') openCarrierModalForNavSearch()
              }}
              className="bg-bg py-2 text-[13.5px]"
            />
            <Button onClick={openCarrierModalForNavSearch} size="sm">
              <SearchIcon width={14} height={14} strokeWidth="2.5" />
              Track
            </Button>
          </div>

          {/* <Link
            href="/"
            className="inline-flex shrink-0 items-center gap-2 rounded-[10px] border border-border bg-transparent px-4 py-2 text-[13px] font-semibold text-slate transition-colors hover:border-orange hover:text-orange"
          >
            <HomeSimpleIcon width={14} height={14} strokeWidth="2.5" />
            Home
          </Link> */}
          <Button
                        onClick={showComingSoon}
                        className="max-[1024px]:gap-1.5 max-[1024px]:rounded-[6px] max-[1024px]:px-3 max-[1024px]:py-1.5 max-[1024px]:text-xs"
                      >
                        <CheckCircleIcon
                          width={16}
                          height={16}
                          strokeWidth="2.5"
                          className="max-[1024px]:h-3.5 max-[1024px]:w-3.5"
                        />
                        Download App
                      </Button>
        </div>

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
                if (e.key === 'Enter') openCarrierModalForNavSearch()
              }}
              className="bg-bg py-2 text-[13.5px]"
            />
            <Button onClick={openCarrierModalForNavSearch} size="sm">
              <SearchIcon width={14} height={14} strokeWidth="2.5" />
              Track
            </Button>
          </div>
        </div>
      </nav>

      <div
        className="border-b border-border bg-white px-6 py-3"
        aria-label="Breadcrumb"
      >
        <div className="mx-auto flex max-w-[1200px] items-center gap-2 text-[13px] text-muted">
          <Link href="/" className="no-underline hover:text-orange">
            Home
          </Link>
          <span>›</span>
          <button
            type="button"
            // onClick={() => router.push('/trackings')}
            className="border-0 bg-transparent p-0 text-inherit transition-colors active:text-orange-dark"
          >
            Track Parcel
          </button>
          <span>›</span>
          <strong className="font-bold text-navy">
            {trackingNumber || parcelId}
          </strong>
        </div>
      </div>

      {parcel?.status === 'unregistered' ? (
        <div className="mx-auto flex min-h-[calc(100vh-200px)] max-w-[760px] flex-col items-center justify-center px-6 py-12">
          <UnregisteredBanner
            busy={updateCarrier.isPending}
            onChangeCarrier={openCarrierModalForChange}
          />
        </div>
      ) : (
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-start gap-7 px-6 pb-10 pt-8 lg:grid-cols-[minmax(0,1fr)_360px] lg:pb-16">
          <section className="min-w-0" aria-label="Tracking timeline">
            {isLoading && <LoadingPanel />}

            {isError && !parcel && (
              <ErrorPanel
                message={
                  'We could not load this parcel. It may have been removed or your session expired.'
                }
                details={error instanceof Error ? error.message : undefined}
                onRetry={refreshParcel}
              />
            )}

            {parcel && (
              <>
                <div className="mb-6 flex flex-col items-start gap-5 rounded-[20px] border border-[#FEE9D6] bg-[#FFFAF5] p-6 sm:flex-row sm:items-center sm:p-7">
                  <div
                    className="flex shrink-0 items-center justify-center rounded-full bg-orange-light text-orange"
                    style={{ width: 52, height: 52 }}
                  >
                    <TruckIcon width={20} height={20} strokeWidth="2.5" />
                  </div>
                  <div className="flex-1">
                    <div className="mb-[3px] text-[11px] font-extrabold uppercase tracking-wider text-orange">
                      {statusLabel(parcel.status)}
                    </div>
                    <h1 className="text-lg font-extrabold leading-tight text-navy">
                      {statusHeadline(parcel.status)}
                    </h1>
                    {parcel.lastEvent && (
                      <p className="mt-1 text-[13.5px] text-muted">
                        Latest update{' '}
                        {carrierDisplayName ? `from ${carrierDisplayName} ` : ''}
                        at {formatEventTime(parcel.lastEvent.at)}
                        {parcel.lastEvent.location
                          ? ` in ${parcel.lastEvent.location}`
                          : ''}
                        .
                      </p>
                    )}
                  </div>
                  <div className="flex shrink-0 flex-col items-end gap-2 sm:ml-auto">
                    {formatEstimatedDelivery(parcel.estimatedDelivery) && (
                      <div className="text-right">
                        <span className="block text-[11px] font-medium text-muted">
                          Estimated delivery
                        </span>
                        <strong className="block text-[15px] text-navy">
                          {formatEstimatedDelivery(parcel.estimatedDelivery)}
                        </strong>
                      </div>
                    )}
                    <button
                      type="button"
                      onClick={refreshParcel}
                      disabled={sync.isPending}
                      aria-busy={sync.isPending || undefined}
                      className="inline-flex items-center gap-1.5 rounded-[10px] border border-border bg-white px-3 py-1.5 text-[12px] font-semibold text-slate transition-all duration-150 hover:border-orange hover:text-orange active:not-disabled:scale-[0.97] active:not-disabled:bg-orange-light disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {sync.isPending && (
                        <svg
                          className="h-3.5 w-3.5 animate-spin"
                          viewBox="0 0 24 24"
                          fill="none"
                          aria-hidden="true"
                        >
                          <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeOpacity="0.25" />
                          <path d="M22 12a10 10 0 0 0-10-10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                        </svg>
                      )}
                      {sync.isPending ? 'Refreshing…' : 'Refresh'}
                    </button>
                  </div>
                </div>

                <ProgressCard status={parcel.status} />

                <RouteMap parcel={parcel} />

                <Timeline parcel={parcel} />
              </>
            )}
          </section>

          <aside
            className="order-first flex flex-col gap-5 lg:order-none"
            aria-label="Shipment details"
          >
            <SidebarCard
              title="Shipment Details"
              icon={<PackageIcon width={15} height={15} strokeWidth="2.5" />}
            >
              <Detail label="Tracking number" value={trackingNumber || '—'} />
              <Detail label="Carrier" value={carrierDisplayName || '—'} />
              <Detail
                label="Status"
                value={parcel ? statusLabel(parcel.status) : '—'}
              />
              <Detail label="Origin" value={locationLabel(parcel?.origin ?? null)} />
              <Detail
                label="Destination"
                value={locationLabel(parcel?.destination ?? null)}
              />
            </SidebarCard>

            <SidebarCard
              title="Tracking Link"
              icon={<LinkIcon width={15} height={15} strokeWidth="2.5" />}
            >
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
                  className="flex h-[34px] w-[34px] items-center justify-center rounded-lg border border-border bg-white text-muted transition-all duration-150 hover:border-orange hover:text-orange active:scale-95 active:bg-orange-light"
                >
                  <CopyIcon width={14} height={14} strokeWidth="2.5" />
                </button>
              </div>
              <p className="px-5 pb-4 pt-1.5 text-[11.5px] text-muted">
                Share this link for live delivery updates.
              </p>
            </SidebarCard>

            <div className="hidden flex-col gap-5 lg:flex">
              {shareSection}
            </div>
          </aside>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:hidden">
            {shareSection}
          </div>
        </div>
      )}

      {toast && (
        <div className="fixed bottom-6 left-1/2 z-[9999] -translate-x-1/2 whitespace-nowrap rounded-[10px] bg-navy px-5 py-3 text-[13.5px] font-bold text-white shadow-[0_12px_40px_rgba(0,0,0,.12)]">
          {toast}
        </div>
      )}

      <CarrierModal
        isOpen={isCarrierModalOpen}
        trackingNumber={
          carrierModalMode === 'nav-search' ? navTracking : trackingNumber
        }
        selectedCarrier={selectedCarrier}
        searchQuery={searchQuery}
        onClose={closeCarrierModal}
        onSelectCarrier={setSelectedCarrier}
        onSearchChange={setSearchQuery}
        filteredCarriers={filteredCarriers}
        onTrack={onCarrierModalTrack}
        isTracking={
          carrierModalMode === 'change-carrier'
            ? updateCarrier.isPending
            : trackingFlow.isSubmitting
        }
        trackLabel={
          carrierModalMode === 'change-carrier' ? 'Update carrier' : 'Track Now'
        }
      />

      {(trackingFlow.isSubmitting || isNavigatingToParcel) &&
        carrierModalMode === 'nav-search' && (
          <FullPageLoader
            variant="fullscreen"
            message={
              selectedCarrier
                ? `Connecting to ${selectedCarrier.name}…`
                : 'Loading your parcel…'
            }
            hint={
              navTracking
                ? `Registering ${navTracking} with our carriers.`
                : undefined
            }
          />
        )}
    </div>
  )
}
