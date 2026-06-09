'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { Button } from '@/components/ui/Button'
import { carrierCategories } from '@/features/carriers/data/carriers'
import type { Carrier } from '@/features/carriers/data/carriers'
import { cn } from '@/lib/utils/cn'
import {
  CheckIcon,
  CloseIcon,
  LightningIcon,
  SearchIcon,
  SearchOffIcon,
} from '@/components/ui/Icons'

interface CarrierModalProps {
  isOpen: boolean
  trackingNumber: string
  selectedCarrier: Carrier | null
  searchQuery: string
  onClose: () => void
  onSelectCarrier: (carrier: Carrier | null) => void
  onSearchChange: (query: string) => void
  filteredCarriers: Carrier[]
  /** Carriers auto-detected from the tracking-number format. */
  detectedCarriers?: Carrier[]
  /**
   * Allow submitting without a selected carrier — the backend then auto-detects
   * it. Off by default so flows that require a carrier (e.g. changing the
   * carrier on an existing parcel) keep the selection mandatory.
   */
  allowAutoDetect?: boolean
  onTrack: () => void
  isTracking?: boolean
  trackLabel?: string
}

export const CarrierModal = ({
  isOpen,
  trackingNumber,
  selectedCarrier,
  searchQuery,
  onClose,
  onSelectCarrier,
  onSearchChange,
  filteredCarriers,
  detectedCarriers = [],
  allowAutoDetect = false,
  onTrack,
  isTracking = false,
  trackLabel = 'Track Now',
}: CarrierModalProps) => {
  const modalRef = useRef<HTMLDivElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)
  const sentinelRef = useRef<HTMLDivElement>(null)
  const searchInputRef = useRef<HTMLInputElement>(null)

  const PAGE_SIZE = 60
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)

  useEffect(() => {
    setVisibleCount(PAGE_SIZE)
    if (scrollRef.current) scrollRef.current.scrollTop = 0
  }, [isOpen, searchQuery])

  useEffect(() => {
    if (!isOpen) return
    const t = window.setTimeout(() => searchInputRef.current?.focus(), 80)
    return () => window.clearTimeout(t)
  }, [isOpen])

  useEffect(() => {
    if (!isOpen) return
    const sentinel = sentinelRef.current
    const root = scrollRef.current
    if (!sentinel || !root) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisibleCount((prev) =>
            Math.min(prev + PAGE_SIZE, filteredCarriers.length),
          )
        }
      },
      { root, rootMargin: '200px 0px' },
    )
    observer.observe(sentinel)
    return () => observer.disconnect()
  }, [isOpen, filteredCarriers.length, visibleCount])

  useEffect(() => {
    if (!isOpen) return

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }

    const handleClickOutside = (e: MouseEvent) => {
      if (modalRef.current && !modalRef.current.contains(e.target as Node)) {
        onClose()
      }
    }

    document.addEventListener('keydown', handleEscape)
    document.addEventListener('mousedown', handleClickOutside)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', handleEscape)
      document.removeEventListener('mousedown', handleClickOutside)
      document.body.style.overflow = prevOverflow
    }
  }, [isOpen, onClose])

  const isSearching = searchQuery.trim().length > 0

  const visibleCarriers = useMemo(
    () => filteredCarriers.slice(0, visibleCount),
    [filteredCarriers, visibleCount],
  )

  // When the detected section is shown (no active search), keep those carriers
  // out of the list below so they aren't listed twice.
  const detectedIds = useMemo(
    () => new Set(detectedCarriers.map((c) => c.id)),
    [detectedCarriers],
  )

  const groupedCarriers = useMemo(
    () =>
      visibleCarriers.reduce(
        (groups, carrier) => {
          if (!isSearching && detectedIds.has(carrier.id)) return groups
          const category = carrierCategories[carrier.category]
          if (!groups[category]) groups[category] = []
          groups[category].push(carrier)
          return groups
        },
        {} as Record<string, Carrier[]>,
      ),
    [visibleCarriers, isSearching, detectedIds],
  )

  const hasMore = visibleCount < filteredCarriers.length
  const hasResults = filteredCarriers.length > 0
  const showDetected = !isSearching && detectedCarriers.length > 0

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-[1000] flex items-end justify-center bg-navy/55 backdrop-blur-md animate-[fadeIn_0.25s_ease-in-out] sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modalTitle"
    >
      <div
        ref={modalRef}
        className="flex max-h-[92dvh] w-full flex-col overflow-hidden rounded-t-[22px] bg-white shadow-[0_20px_60px_rgba(15,23,42,.18)] animate-[slideUp_0.3s_ease-out] sm:max-h-[min(88dvh,720px)] sm:max-w-[580px] sm:rounded-[20px]"
      >
        {/* Mobile grabber */}
        <div className="flex justify-center pt-2.5 pb-1 sm:hidden">
          <div className="h-1.5 w-10 rounded-full bg-gray-200" />
        </div>

        {/* Header */}
        <div className="flex shrink-0 items-start justify-between gap-4 px-6 pb-4 pt-5 sm:px-7 sm:pt-7">
          <div className="min-w-0">
            <h2
              id="modalTitle"
              className="text-[19px] font-extrabold leading-tight text-navy sm:text-xl"
            >
              Select your carrier
            </h2>
            <p className="mt-1 flex flex-wrap items-center gap-x-1.5 gap-y-1 text-[13px] text-muted">
              <span>Tracking</span>
              <span className="inline-flex items-center rounded-md bg-orange-light px-2 py-[2px] font-mono text-[11.5px] font-bold uppercase tracking-wider text-orange">
                {trackingNumber}
              </span>
            </p>
          </div>

          <button
            onClick={onClose}
            aria-label="Close modal"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border text-muted transition-all duration-150 hover:border-navy hover:bg-bg hover:text-navy active:scale-90"
          >
            <CloseIcon width={16} height={16} strokeWidth="2.5" />
          </button>
        </div>

        {/* Search */}
        <div className="shrink-0 px-6 pb-3 sm:px-7">
          <div
            className={cn(
              'group flex items-center gap-2 rounded-[10px] border-[1.5px] border-border bg-white px-3.5 py-2.5 transition-all duration-150',
              'focus-within:border-orange focus-within:shadow-[0_0_0_3px_rgba(249,115,22,0.10)]',
            )}
          >
            <SearchIcon
              width={16}
              height={16}
              strokeWidth="2.2"
              className="shrink-0 text-muted transition-colors group-focus-within:text-orange"
            />
            <input
              ref={searchInputRef}
              type="text"
              placeholder="Search by name, code, country…"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              aria-label="Search carriers"
              className="min-w-0 flex-1 bg-transparent text-sm text-navy outline-none placeholder:text-muted"
            />
            {isSearching && (
              <button
                type="button"
                onClick={() => {
                  onSearchChange('')
                  searchInputRef.current?.focus()
                }}
                aria-label="Clear search"
                className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-muted transition-colors hover:bg-bg hover:text-navy"
              >
                <CloseIcon width={12} height={12} strokeWidth="2.5" />
              </button>
            )}
          </div>

          <div className="mt-2.5 flex items-center justify-between text-[11.5px] text-muted">
            <span className="font-semibold uppercase tracking-wider">
              {isSearching
                ? hasResults
                  ? `${filteredCarriers.length} match${filteredCarriers.length === 1 ? '' : 'es'}`
                  : 'No matches'
                : 'Popular carriers'}
            </span>
            {!isSearching && (
              <span className="text-[11px]">3,200+ supported</span>
            )}
          </div>
        </div>

        {/* Body */}
        <div
          ref={scrollRef}
          className="min-h-0 flex-1 overflow-y-auto px-6 pb-4 sm:px-7"
        >
          <div>
            {showDetected && (
              <div className="mb-1 mt-4 rounded-xl border-[1.5px] border-orange/35 bg-orange-light/40 p-3 first:mt-0">
                <div className="mb-2 flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-[0.14em] text-orange">
                  <LightningIcon width={13} height={13} />
                  {detectedCarriers.length === 1
                    ? 'Detected from tracking number'
                    : 'Likely matches for this tracking number'}
                </div>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {detectedCarriers.map((carrier) => {
                    const isSelected = selectedCarrier?.id === carrier.id
                    return (
                      <button
                        key={`detected-${carrier.id}`}
                        onClick={() => onSelectCarrier(carrier)}
                        aria-pressed={isSelected}
                        className={cn(
                          'group relative flex items-center gap-3 rounded-xl border-[1.5px] bg-white p-2.5 pr-9 text-left transition-all duration-150',
                          'hover:shadow-sm active:scale-[0.985]',
                          isSelected
                            ? 'border-orange shadow-[0_0_0_3px_rgba(249,115,22,0.14)]'
                            : 'border-orange/40 hover:border-orange',
                        )}
                      >
                        <div
                          className={cn(
                            'flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-border/60 bg-white [&_svg]:h-full [&_svg]:w-full',
                            isSelected && 'border-orange/30',
                          )}
                        >
                          {carrier.logo || (
                            <div className="flex h-full w-full items-center justify-center bg-orange-light text-[13px] font-extrabold text-orange">
                              {carrier.name.charAt(0)}
                            </div>
                          )}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="truncate text-[13.5px] font-semibold leading-tight text-navy">
                            {carrier.name}
                          </div>
                          {carrier.country && (
                            <div className="mt-0.5 truncate text-[11.5px] text-muted">
                              {carrier.country}
                            </div>
                          )}
                        </div>
                        <span
                          className={cn(
                            'absolute right-2.5 top-1/2 flex h-5 w-5 -translate-y-1/2 items-center justify-center rounded-full border-[1.5px] transition-all duration-150',
                            isSelected
                              ? 'border-orange bg-orange text-white'
                              : 'border-border bg-white text-transparent group-hover:border-orange/50',
                          )}
                          aria-hidden="true"
                        >
                          {isSelected && (
                            <CheckIcon width={11} height={11} strokeWidth="3" />
                          )}
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>
            )}
            {Object.entries(groupedCarriers).map(([category, carriers]) => (
              <div key={category}>
                <div className="sticky top-0 z-10 -mx-6 mb-2 mt-4 bg-white/95 px-6 py-1.5 text-[10.5px] font-bold uppercase tracking-[0.14em] text-muted backdrop-blur first:mt-0 sm:-mx-7 sm:px-7">
                  <span className="inline-flex items-center gap-2">
                    {category}
                    <span className="rounded-full bg-bg px-1.5 py-[1px] text-[10px] font-bold text-slate">
                      {/* {carriers.length} */}
                    </span>
                  </span>
                </div>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {carriers.map((carrier) => {
                    const isSelected = selectedCarrier?.id === carrier.id
                    return (
                      <button
                        key={carrier.id}
                        onClick={() => onSelectCarrier(carrier)}
                        aria-pressed={isSelected}
                        className={cn(
                          'group relative flex items-center gap-3 rounded-xl border-[1.5px] border-border bg-white p-2.5 pr-9 text-left transition-all duration-150',
                          'hover:border-orange/60 hover:bg-orange-light/50 hover:shadow-sm',
                          'active:scale-[0.985]',
                          isSelected &&
                            'border-orange bg-orange-light shadow-[0_0_0_3px_rgba(249,115,22,0.14)]',
                        )}
                      >
                        <div
                          className={cn(
                            'flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-border/60 bg-white transition-colors [&_svg]:h-full [&_svg]:w-full',
                            isSelected && 'border-orange/30',
                          )}
                        >
                          {carrier.logo || (
                            <div className="flex h-full w-full items-center justify-center bg-orange-light text-[13px] font-extrabold text-orange">
                              {carrier.name.charAt(0)}
                            </div>
                          )}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="truncate text-[13.5px] font-semibold leading-tight text-navy">
                            {carrier.name}
                          </div>
                          {carrier.country && (
                            <div className="mt-0.5 truncate text-[11.5px] text-muted">
                              {carrier.country}
                            </div>
                          )}
                        </div>
                        <span
                          className={cn(
                            'absolute right-2.5 top-1/2 flex h-5 w-5 -translate-y-1/2 items-center justify-center rounded-full border-[1.5px] transition-all duration-150',
                            isSelected
                              ? 'border-orange bg-orange text-white'
                              : 'border-border bg-white text-transparent group-hover:border-orange/50',
                          )}
                          aria-hidden="true"
                        >
                          {isSelected && (
                            <CheckIcon
                              width={11}
                              height={11}
                              strokeWidth="3"
                            />
                          )}
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>
            ))}

            {filteredCarriers.length === 0 && (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-bg text-muted">
                  <SearchOffIcon width={20} height={20} strokeWidth="2" />
                </div>
                <div className="text-[14px] font-semibold text-navy">
                  No carriers match &ldquo;{searchQuery}&rdquo;
                </div>
                <div className="mt-1 max-w-xs text-[12.5px] text-muted">
                  Try a shorter keyword, the carrier code, or the country name.
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onSearchChange('')
                    searchInputRef.current?.focus()
                  }}
                  className="mt-4 rounded-md px-3 py-1.5 text-[12.5px] font-semibold text-orange transition-colors hover:bg-orange-light"
                >
                  Clear search
                </button>
              </div>
            )}

            {hasMore && (
              <div
                ref={sentinelRef}
                className="flex items-center justify-center py-6 text-[12px] text-muted"
                aria-live="polite"
              >
                <svg
                  className="mr-2 h-3.5 w-3.5 animate-spin"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <circle
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeOpacity="0.25"
                  />
                  <path
                    d="M22 12a10 10 0 0 0-10-10"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
                Loading more carriers…
              </div>
            )}

            {!hasMore && filteredCarriers.length > PAGE_SIZE && (
              <div className="py-5 text-center text-[11.5px] text-muted">
                Showing all {filteredCarriers.length} carriers
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="flex shrink-0 items-center justify-between gap-3 border-t border-border bg-white px-6 py-4 shadow-[0_-12px_24px_rgba(15,23,42,.06)] sm:px-7">
          <div className="min-w-0 flex-1 text-[12.5px]">
            {selectedCarrier ? (
              <div className="flex items-center gap-2 text-slate">
                <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-orange text-white">
                  <CheckIcon width={10} height={10} strokeWidth="3" />
                </span>
                <span className="truncate">
                  <span className="font-semibold text-navy">
                    {selectedCarrier.name}
                  </span>{' '}
                  selected
                </span>
              </div>
            ) : (
              <span className="text-muted">
                {allowAutoDetect
                  ? "No carrier? We'll detect it automatically."
                  : 'Choose a carrier to continue'}
              </span>
            )}
          </div>

          <div className="flex shrink-0 gap-2">
            <Button
              variant="ghost"
              onClick={onClose}
              disabled={isTracking}
              className="hidden sm:inline-flex"
            >
              Cancel
            </Button>
            <Button
              onClick={onTrack}
              disabled={!allowAutoDetect && !selectedCarrier}
              loading={isTracking}
            >
              {!isTracking && (
                <SearchIcon width={15} height={15} strokeWidth="2.5" />
              )}
              {isTracking
                ? 'Tracking…'
                : selectedCarrier || !allowAutoDetect
                  ? trackLabel
                  : 'Track anyway'}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
