'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { carrierCategories } from '@/features/carriers/data/carriers'
import type { Carrier } from '@/features/carriers/data/carriers'
import { cn } from '@/shared/utils/cn'
import { CloseIcon, SearchIcon } from '@/components/ui/Icons'

interface CarrierModalProps {
  isOpen: boolean
  trackingNumber: string
  selectedCarrier: Carrier | null
  searchQuery: string
  onClose: () => void
  onSelectCarrier: (carrier: Carrier | null) => void
  onSearchChange: (query: string) => void
  filteredCarriers: Carrier[]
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
  onTrack,
  isTracking = false,
  trackLabel = 'Track Now',
}: CarrierModalProps) => {
  const modalRef = useRef<HTMLDivElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)
  const sentinelRef = useRef<HTMLDivElement>(null)

  const PAGE_SIZE = 60
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)

  useEffect(() => {
    setVisibleCount(PAGE_SIZE)
    if (scrollRef.current) scrollRef.current.scrollTop = 0
  }, [isOpen, searchQuery])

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

  const visibleCarriers = useMemo(
    () => filteredCarriers.slice(0, visibleCount),
    [filteredCarriers, visibleCount],
  )

  const groupedCarriers = useMemo(
    () =>
      visibleCarriers.reduce(
        (groups, carrier) => {
          const category = carrierCategories[carrier.category]
          if (!groups[category]) groups[category] = []
          groups[category].push(carrier)
          return groups
        },
        {} as Record<string, Carrier[]>,
      ),
    [visibleCarriers],
  )

  const hasMore = visibleCount < filteredCarriers.length

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-[1000] flex items-center justify-center bg-navy/55 p-4 backdrop-blur-md animate-[fadeIn_0.3s_ease-in-out]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modalTitle"
    >
      <div
        ref={modalRef}
        className="flex max-h-[min(90dvh,760px)] w-full max-w-[560px] flex-col overflow-hidden rounded-[20px] bg-white shadow-[0_12px_40px_rgba(0,0,0,.12)] animate-[slideUp_0.3s_ease-out]"
      >
        {/* Header */}
        <div className="flex shrink-0 items-start justify-between gap-4 border-b border-border bg-white px-7 pb-5 pt-7">
          <div>
            <h2
              id="modalTitle"
              className="text-xl font-extrabold text-navy"
            >
              Select Your Carrier
            </h2>
            <p className="mt-1 text-sm text-muted">
              Which carrier shipped this package?
            </p>
            <span className="mt-1.5 inline-block rounded-md bg-orange-light px-2.5 py-[3px] text-xs font-bold uppercase tracking-wider text-orange">
              {trackingNumber}
            </span>
          </div>

          <button
            onClick={onClose}
            aria-label="Close modal"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border text-muted transition-all duration-200 hover:bg-bg hover:text-navy active:scale-90 active:bg-border"
          >
            <CloseIcon width={16} height={16} strokeWidth="2.5" />
          </button>
        </div>

        {/* Body */}
        <div ref={scrollRef} className="min-h-0 flex-1 overflow-y-auto p-7">
          <Input
            type="text"
            placeholder="Search by name, code, country..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            aria-label="Search carriers"
          />

          <div className="mt-5">
            {Object.entries(groupedCarriers).map(([category, carriers]) => (
              <div key={category}>
                <div className="mb-2.5 mt-5 text-[11px] font-bold uppercase tracking-wider text-muted first:mt-0">
                  {category}
                </div>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {carriers.map((carrier) => (
                    <button
                      key={carrier.id}
                      onClick={() => onSelectCarrier(carrier)}
                      aria-pressed={selectedCarrier?.id === carrier.id}
                      className={cn(
                        'flex items-center gap-3 rounded-xl border-[1.5px] border-border bg-white p-3 text-left transition-all duration-150 hover:border-orange hover:bg-orange-light active:scale-[0.98]',
                        selectedCarrier?.id === carrier.id &&
                          'border-orange bg-orange-light shadow-[0_0_0_3px_rgba(249,115,22,0.12)]',
                      )}
                    >
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-lg text-[11px] font-extrabold [&_svg]:h-full [&_svg]:w-full">
                        {carrier.logo || (
                          <div className="flex h-full w-full items-center justify-center rounded-lg bg-orange-light text-orange">
                            {carrier.name.charAt(0)}
                          </div>
                        )}
                      </div>
                      <div>
                        <div className="text-[13px] font-semibold text-navy">
                          {carrier.name}
                        </div>
                        {carrier.country && (
                          <div className="mt-0.5 text-[11px] text-muted">
                            {carrier.country}
                          </div>
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            ))}

            {filteredCarriers.length === 0 && (
              <div className="py-8 text-center text-muted">
                No carriers found matching &quot;{searchQuery}&quot;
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
                  <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeOpacity="0.25" />
                  <path d="M22 12a10 10 0 0 0-10-10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                </svg>
                Loading more carriers…
              </div>
            )}

            {!hasMore && filteredCarriers.length > PAGE_SIZE && (
              <div className="py-6 text-center text-[11.5px] text-muted">
                Showing all {filteredCarriers.length} carriers
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="flex shrink-0 flex-col-reverse justify-end gap-3 border-t border-border bg-white px-7 py-5 shadow-[0_-12px_24px_rgba(15,23,42,.06)] sm:flex-row">
          <Button variant="ghost" onClick={onClose} disabled={isTracking}>
            Cancel
          </Button>
          <Button
            onClick={onTrack}
            disabled={!selectedCarrier}
            loading={isTracking}
          >
            {!isTracking && (
              <SearchIcon width={15} height={15} strokeWidth="2.5" />
            )}
            {isTracking ? 'Tracking…' : trackLabel}
          </Button>
        </div>
      </div>
    </div>
  )
}
