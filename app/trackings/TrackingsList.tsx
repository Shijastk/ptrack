'use client'

import Link from 'next/link'
import { useEffect, useMemo, useState } from 'react'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import {
  ArrowRightIcon,
  InfoIcon,
  PackageIcon,
  PlusIcon,
  SearchIcon,
  TruckIcon,
} from '@/components/ui/Icons'
import { DirectoryPagination } from '@/components/sections/carriers/DirectoryPagination'
import { useParcels } from '@/features/tracking/queries/useParcels'
import {
  locationLabel,
  statusLabel,
} from '@/features/tracking/utils/timeline'
import { resolveCarrierName } from '@/features/tracking/utils/mapCarrier'
import {
  formatEstimatedDelivery,
  formatEventTime,
} from '@/shared/utils/formatDate'
import { isApiError } from '@/shared/api/errors'
import { useAuthStore } from '@/shared/stores/authStore'
import type { ParcelStatus, ParcelView } from '@/shared/api/types/parcel'

const PAGE_SIZE = 20

type StatusFilter = 'all' | ParcelStatus

const STATUS_FILTERS: { value: StatusFilter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'in_transit', label: 'In transit' },
  { value: 'out_for_delivery', label: 'Out for delivery' },
  { value: 'delivered', label: 'Delivered' },
  { value: 'pending', label: 'Pending' },
  { value: 'exception', label: 'Exception' },
]

const STATUS_PILL: Record<ParcelStatus, string> = {
  pending: 'bg-bg text-slate ring-1 ring-border',
  info_received: 'bg-bg text-slate ring-1 ring-border',
  in_transit: 'bg-orange-light text-orange ring-1 ring-orange/25',
  out_for_delivery: 'bg-orange-light text-orange ring-1 ring-orange/25',
  delivered: 'bg-green-bg text-green ring-1 ring-green/25',
  exception: 'bg-[#FEE2E2] text-[#B91C1C] ring-1 ring-[#B91C1C]/20',
  expired: 'bg-bg text-muted ring-1 ring-border',
  unregistered: 'bg-bg text-muted ring-1 ring-border',
}

const friendlyError = (err: unknown): string => {
  if (isApiError(err)) {
    switch (err.code) {
      case 'PAYMENT_PAST_DUE':
        return 'Your subscription is past due. Restore billing to continue tracking.'
      case 'NETWORK_ERROR':
        return "Couldn't reach the server. Check your connection and try again."
      case 'UNAUTHORIZED':
        return 'Your session expired. Refresh the page to sign back in.'
      case 'INTERNAL_ERROR':
        return 'The server hit an error. Please try again in a moment.'
      default:
        return err.message
    }
  }
  if (err instanceof Error) return err.message
  return 'Something went wrong fetching your trackings.'
}

export const TrackingsList = () => {
  const authStatus = useAuthStore((s) => s.status)
  const sessionReady = authStatus === 'authed' || authStatus === 'guest'

  const [page, setPage] = useState(1)
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all')
  const [listQuery, setListQuery] = useState('')

  const { data, isLoading, isError, error, refetch, isFetching, isPlaceholderData } =
    useParcels({ page, limit: PAGE_SIZE, enabled: sessionReady })

  useEffect(() => {
    setPage(1)
  }, [statusFilter, listQuery])

  const parcels = data?.items ?? []
  const reportedTotal = data?.totalCount ?? 0
  // Some backends respond with items but a missing/0 totalCount — trust items in that case.
  const totalCount = Math.max(reportedTotal, parcels.length)
  const totalPages = Math.max(1, Math.ceil(totalCount / PAGE_SIZE))

  useEffect(() => {
    if (page > totalPages) setPage(totalPages)
  }, [page, totalPages])

  const filteredParcels = useMemo(() => {
    const q = listQuery.trim().toLowerCase()
    return parcels.filter((p) => {
      if (statusFilter !== 'all' && p.status !== statusFilter) return false
      if (!q) return true
      return (
        p.trackingNumber.toLowerCase().includes(q) ||
        (p.title ?? '').toLowerCase().includes(q) ||
        (resolveCarrierName(p.carrierName, p.carrierCode) ?? '')
          .toLowerCase()
          .includes(q)
      )
    })
  }, [parcels, statusFilter, listQuery])

  const showInitialSkeleton =
    (isLoading && !data) || (!sessionReady && authStatus === 'booting')

  return (
    <div className="bg-bg text-navy">


      <div className="mx-auto max-w-[1200px] px-6 pb-16 pt-8">
        <header className="mb-6 flex flex-col gap-5 sm:mb-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="mb-2 inline-flex items-center gap-2 rounded-full bg-orange-light px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-orange">
              <PackageIcon width={12} height={12} strokeWidth="2.5" />
              Your parcels
            </span>
            <h1 className="text-2xl font-extrabold leading-tight text-navy sm:text-3xl">
              All Trackings
            </h1>
            <p className="mt-1 text-[13.5px] text-muted">
              {totalCount === 0
                ? 'No parcels yet — track your first one below.'
                : `${totalCount} parcel${totalCount === 1 ? '' : 's'} on your account.`}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => void refetch()}
              disabled={isFetching || !sessionReady}
              aria-busy={isFetching || undefined}
              className="inline-flex items-center gap-1.5 rounded-[10px] border border-border bg-white px-3 py-2 text-[12.5px] font-semibold text-slate transition-all duration-150 hover:border-orange hover:text-orange active:not-disabled:scale-[0.97] active:not-disabled:bg-orange-light disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isFetching && (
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
              {isFetching ? 'Refreshing…' : 'Refresh'}
            </button>
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-[10px] bg-orange px-4 py-2 text-[13px] font-semibold text-white transition-colors duration-200 hover:bg-orange-dark"
            >
              <PlusIcon width={14} height={14} strokeWidth="2.5" />
              Track new parcel
            </Link>
          </div>
        </header>

        <div className="mb-2 flex flex-col gap-3 rounded-[20px] border border-border bg-white p-3 sm:flex-row sm:items-center sm:p-3">
          <div className="relative flex-1">
            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted">
              <SearchIcon width={14} height={14} strokeWidth="2.5" />
            </span>
            <Input
              type="text"
              placeholder="Search by tracking number, title or carrier"
              aria-label="Search your parcels"
              value={listQuery}
              onChange={(e) => setListQuery(e.target.value)}
              className="border-0 bg-bg pl-9 py-2.5 text-[13.5px]"
            />
          </div>
          <div className="flex flex-wrap gap-1.5 sm:flex-nowrap sm:overflow-x-auto">
            {STATUS_FILTERS.map((f) => {
              const active = statusFilter === f.value
              return (
                <button
                  key={f.value}
                  type="button"
                  onClick={() => setStatusFilter(f.value)}
                  aria-pressed={active}
                  className={
                    'inline-flex shrink-0 items-center rounded-[10px] px-3 py-2 text-[12.5px] font-semibold transition-all duration-150 active:scale-95 ' +
                    (active
                      ? 'bg-navy text-white shadow-sm'
                      : 'border border-border bg-white text-slate hover:border-orange hover:text-orange active:bg-orange-light')
                  }
                >
                  {f.label}
                </button>
              )
            })}
          </div>
        </div>

        {totalPages > 1 && (
          <p className="mb-5 inline-flex items-center gap-1.5 text-[11.5px] text-muted">
            <InfoIcon width={12} height={12} strokeWidth="2.5" />
            Filters apply to this page only.
          </p>
        )}

        {showInitialSkeleton && <ParcelsSkeleton />}

        {isError && !showInitialSkeleton && (
          <div className="rounded-[20px] border border-border bg-white p-7">
            <h2 className="text-base font-extrabold text-navy">
              Could not load your parcels
            </h2>
            <p className="mt-2 text-sm text-muted">{friendlyError(error)}</p>
            <div className="mt-4">
              <Button
                size="sm"
                onClick={() => void refetch()}
                loading={isFetching}
              >
                {isFetching ? 'Retrying…' : 'Try again'}
              </Button>
            </div>
          </div>
        )}

        {!showInitialSkeleton && !isError && parcels.length === 0 && <EmptyState />}

        {!showInitialSkeleton &&
          !isError &&
          parcels.length > 0 &&
          filteredParcels.length === 0 && (
            <NoResultsState
              onClear={() => {
                setListQuery('')
                setStatusFilter('all')
              }}
            />
          )}

        {!showInitialSkeleton && filteredParcels.length > 0 && (
          <>
            <ul
              className={
                'grid grid-cols-1 gap-4 md:grid-cols-2 ' +
                (isPlaceholderData ? 'opacity-60 transition-opacity' : '')
              }
              aria-label="Your parcels"
              aria-busy={isFetching}
            >
              {filteredParcels.map((p) => (
                <li key={p.parcelId}>
                  <ParcelCard parcel={p} />
                </li>
              ))}
            </ul>

            <DirectoryPagination
              page={page}
              totalPages={totalPages}
              onPageChange={setPage}
            />
          </>
        )}
      </div>
    </div>
  )
}

const ParcelCard = ({ parcel }: { parcel: ParcelView }) => {
  const eta = formatEstimatedDelivery(parcel.estimatedDelivery)
  const lastEventTime = parcel.lastEvent
    ? formatEventTime(parcel.lastEvent.at)
    : ''
  const isUnregistered = parcel.status === 'unregistered'

  return (
    <Link
      href={`/tracking/${encodeURIComponent(parcel.parcelId)}`}
      className="group flex h-full flex-col gap-4 rounded-[20px] border border-border bg-white p-5 no-underline transition-colors duration-200 hover:border-orange/40"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-start gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-light text-orange">
            <TruckIcon width={18} height={18} strokeWidth="2.5" />
          </span>
          <div className="min-w-0">
            <div className="truncate text-[14px] font-extrabold text-navy">
              {parcel.title || parcel.trackingNumber || 'Untitled parcel'}
            </div>
            <div className="mt-0.5 truncate text-[12.5px] text-muted">
              {resolveCarrierName(parcel.carrierName, parcel.carrierCode) ||
                'Carrier not identified'}
              {parcel.title ? ` · ${parcel.trackingNumber}` : ''}
            </div>
          </div>
        </div>
        <div className="flex shrink-0 flex-col items-end gap-1">
          <span
            className={
              'rounded-full px-2.5 py-1 text-[10.5px] font-extrabold uppercase tracking-wider ' +
              STATUS_PILL[parcel.status]
            }
          >
            {statusLabel(parcel.status)}
          </span>
          {isUnregistered && (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#FFFAF5] px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-orange ring-1 ring-orange/25">
              <InfoIcon width={10} height={10} strokeWidth="2.5" />
              Needs carrier
            </span>
          )}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 rounded-[14px] bg-bg p-3">
        <Cell label="From" value={locationLabel(parcel.origin)} />
        <Cell label="To" value={locationLabel(parcel.destination)} />
        <Cell
          label="Latest scan"
          value={
            parcel.lastEvent
              ? parcel.lastEvent.location
                ? `${parcel.lastEvent.location}${lastEventTime ? ` · ${lastEventTime}` : ''}`
                : lastEventTime || '—'
              : '—'
          }
        />
        <Cell label="Estimated delivery" value={eta ?? '—'} />
      </div>

      <div className="mt-auto flex items-center justify-between gap-3">
        <span className="text-[12px] text-muted">
          {parcel.lastEvent?.description
            ? parcel.lastEvent.description
            : isUnregistered
              ? 'Pick a carrier to start tracking'
              : 'Awaiting carrier update'}
        </span>
        <span className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-orange">
          {isUnregistered ? 'Fix carrier' : 'View details'}
          <ArrowRightIcon width={14} height={14} strokeWidth="2.5" />
        </span>
      </div>
    </Link>
  )
}

const Cell = ({ label, value }: { label: string; value: string }) => (
  <div className="min-w-0">
    <span className="block text-[10.5px] font-extrabold uppercase tracking-wider text-muted">
      {label}
    </span>
    <strong className="mt-0.5 block truncate text-[12.5px] text-navy">
      {value}
    </strong>
  </div>
)

const ParcelsSkeleton = () => (
  <ul className="grid grid-cols-1 gap-4 md:grid-cols-2" aria-hidden="true">
    {Array.from({ length: 4 }).map((_, i) => (
      <li
        key={i}
        className="animate-pulse rounded-[20px] border border-border bg-white p-5"
      >
        <div className="mb-4 flex items-center gap-3">
          <div className="h-11 w-11 rounded-xl bg-bg" />
          <div className="flex-1">
            <div className="mb-2 h-3.5 w-2/3 rounded bg-bg" />
            <div className="h-3 w-1/3 rounded bg-bg" />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3 rounded-[14px] bg-bg p-3">
          <div className="h-9 rounded bg-white/60" />
          <div className="h-9 rounded bg-white/60" />
          <div className="h-9 rounded bg-white/60" />
          <div className="h-9 rounded bg-white/60" />
        </div>
      </li>
    ))}
  </ul>
)

const EmptyState = () => (
  <div className="rounded-[20px] border border-dashed border-border bg-white p-10 text-center">
    <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-light text-orange">
      <PackageIcon width={22} height={22} strokeWidth="2.5" />
    </div>
    <h2 className="text-lg font-extrabold text-navy">No trackings yet</h2>
    <p className="mx-auto mt-1 max-w-md text-[13.5px] text-muted">
      Track your first parcel and we will keep it here so you can see status,
      ETAs and scans at a glance.
    </p>
    <div className="mt-5 inline-flex">
      <Link
        href="/"
        className="inline-flex items-center gap-2 rounded-[10px] bg-orange px-5 py-2.5 text-[13.5px] font-semibold text-white transition-colors duration-200 hover:bg-orange-dark"
      >
        <PlusIcon width={14} height={14} strokeWidth="2.5" />
        Track your first parcel
      </Link>
    </div>
  </div>
)

const NoResultsState = ({ onClear }: { onClear: () => void }) => (
  <div className="flex min-h-[calc(100vh-340px)] flex-col items-center justify-center text-center">
    <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-light text-orange">
      <TruckIcon width={22} height={22} strokeWidth="2.5" />
    </div>
    <h2 className="text-base font-extrabold text-navy">
      No parcels match your filters
    </h2>
    <p className="mt-1 text-[13px] text-muted">
      Try a different status or clear your search to see everything.
    </p>
    <div className="mt-4">
      <Button size="sm" variant="ghost" onClick={onClear}>
        Clear filters
      </Button>
    </div>
  </div>
)
