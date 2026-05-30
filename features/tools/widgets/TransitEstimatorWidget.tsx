'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import { ArrowRightIcon, MapPinIcon } from '@/components/ui/Icons'
import { citySlug } from '@/features/tools/data/routes'
import { searchPlaces, type PlaceResult } from '@/features/tools/logic/places'
import {
  estimateTransitFromPoints,
  LANE_LABELS,
  SERVICE_LABELS,
  type Point,
  type ServiceTier,
} from '@/features/tools/logic/transit'

const SEARCH_DEBOUNCE_MS = 350
const TIERS: ServiceTier[] = ['express', 'standard', 'economy']

function formatKm(km: number): string {
  if (km < 100) return `${Math.round(km)} km`
  return `${Math.round(km).toLocaleString('en-US')} km`
}

function placePoint(p: PlaceResult): Point {
  return { lat: p.lat, lng: p.lng, source: 'postcode', label: p.label }
}

export function TransitEstimatorWidget() {
  const [from, setFrom] = useState<PlaceResult | null>(null)
  const [to, setTo] = useState<PlaceResult | null>(null)

  // Live estimate from the real geocoded coordinates — works for ANY pair of
  // places (same city, same country, or intercontinental), not just our country
  // list. Distance is great-circle; the day windows are a distance heuristic.
  const estimate = useMemo(() => {
    if (!from || !to) return null
    const a = placePoint(from)
    const b = placePoint(to)
    const tiers = TIERS.map((tier) => {
      const est = estimateTransitFromPoints(a, b, tier)
      return {
        tier,
        label: SERVICE_LABELS[tier],
        minDays: est.minDays,
        maxDays: est.maxDays,
      }
    })
    const base = estimateTransitFromPoints(a, b, 'standard')
    return {
      distanceKm: base.distanceKm,
      laneLabel: LANE_LABELS[base.lane],
      tiers,
    }
  }, [from, to])

  // Link to the indexable, on-demand city-to-city guide for this exact pair.
  // Works for same-country pairs (Mumbai → Delhi) and international ones alike.
  const guideLink = useMemo(() => {
    if (!from?.countryCode || !to?.countryCode) return null
    if (from.lat === to.lat && from.lng === to.lng) return null
    const fromCity = from.label.split(',')[0].trim()
    const toCity = to.label.split(',')[0].trim()
    return {
      href: `/tools/transit-time-estimator/${citySlug(fromCity, from.countryCode)}-to-${citySlug(toCity, to.countryCode)}`,
      from: fromCity,
      to: toCity,
    }
  }, [from, to])

  return (
    <div>
      <div className="grid gap-4 sm:grid-cols-2">
        <PlaceSearch label="Ships from" value={from} onSelect={setFrom} />
        <PlaceSearch label="Ships to" value={to} onSelect={setTo} />
      </div>

      {estimate ? (
        <div className="mt-6">
          <div className="grid gap-3 sm:grid-cols-3">
            {estimate.tiers.map((t) => (
              <div
                key={t.tier}
                className="flex flex-col rounded-xl bg-white p-4 shadow-sm ring-1 ring-border"
              >
                <span className="text-sm font-semibold text-navy">{t.label}</span>
                <span className="mt-2 whitespace-nowrap text-2xl font-bold leading-none text-navy tabular-nums">
                  {t.minDays}–{t.maxDays}
                </span>
                <span className="mt-1 text-[12px] text-muted">business days</span>
              </div>
            ))}
          </div>

          <p className="mt-3 text-[13px] text-muted">
            {from!.label} → {to!.label} · ~{formatKm(estimate.distanceKm)} ·{' '}
            {estimate.laneLabel}. Estimated from straight-line distance; customs,
            holidays and remote areas can add time. Not a quote.
          </p>

          {guideLink && (
            <Link
              href={guideLink.href}
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-orange hover:underline"
            >
              See the full {guideLink.from} → {guideLink.to} shipping guide
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          )}
        </div>
      ) : (
        <div className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-border bg-gray-50 px-5 py-3.5 text-sm font-medium text-gray-400">
          Pick an origin and destination to see the estimate
        </div>
      )}
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/*  Worldwide place autocomplete                                              */
/* -------------------------------------------------------------------------- */

interface PlaceSearchProps {
  label: string
  value: PlaceResult | null
  onSelect: (place: PlaceResult | null) => void
}

function PlaceSearch({ label, value, onSelect }: PlaceSearchProps) {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<PlaceResult[]>([])
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  // The text shown in the input: the selected place's label, else what's typed.
  const text = value ? value.label : query

  // Debounced search. The fetch + state updates happen inside the timeout (async),
  // never synchronously in the effect body.
  useEffect(() => {
    if (value) return // a place is selected; nothing to search
    const q = query.trim()
    const controller = new AbortController()
    const t = setTimeout(async () => {
      setLoading(true)
      const r = await searchPlaces(q, controller.signal)
      if (controller.signal.aborted) return
      setResults(r)
      setLoading(false)
      setOpen(r.length > 0)
    }, SEARCH_DEBOUNCE_MS)
    return () => {
      clearTimeout(t)
      controller.abort()
    }
  }, [query, value])

  // Close the dropdown on outside click.
  useEffect(() => {
    if (!open) return
    const onDocClick = (e: MouseEvent) => {
      if (!containerRef.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', onDocClick)
    return () => document.removeEventListener('mousedown', onDocClick)
  }, [open])

  const choose = (place: PlaceResult) => {
    onSelect(place)
    setOpen(false)
    setResults([])
    setQuery('')
  }

  return (
    <div ref={containerRef} className="relative">
      <label className="mb-2 block text-sm font-semibold text-slate">
        {label}
      </label>
      <div className="relative">
        <MapPinIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
        <input
          type="text"
          value={text}
          onChange={(e) => {
            if (value) onSelect(null)
            setQuery(e.target.value)
          }}
          onFocus={() => results.length > 0 && setOpen(true)}
          placeholder="Search any city or country…"
          aria-label={`${label} location`}
          autoComplete="off"
          className="w-full rounded-[8px] border border-border bg-white py-2.5 pl-9 pr-8 text-sm font-medium text-navy placeholder:font-normal placeholder:text-gray-400 focus:border-orange focus:outline-none focus:ring-2 focus:ring-orange/15"
        />
        {value && (
          <button
            type="button"
            onClick={() => {
              onSelect(null)
              setQuery('')
            }}
            aria-label="Clear"
            className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-muted hover:text-navy"
          >
            ✕
          </button>
        )}
      </div>

      {open && !value && (
        <ul
          role="listbox"
          className="absolute left-0 right-0 z-50 mt-1.5 max-h-64 overflow-auto rounded-[10px] border border-border bg-white py-1 shadow-[0_6px_20px_rgba(16,24,40,0.08)]"
        >
          {loading && results.length === 0 ? (
            <li className="px-4 py-2 text-sm text-muted">Searching…</li>
          ) : results.length === 0 ? (
            <li className="px-4 py-2 text-sm text-muted">No matches.</li>
          ) : (
            results.map((r) => (
              <li
                key={r.id}
                role="option"
                aria-selected={false}
                onMouseDown={(e) => {
                  e.preventDefault()
                  choose(r)
                }}
                className="mx-1.5 cursor-pointer rounded-md px-3 py-2 text-left text-sm text-navy hover:bg-gray-100"
              >
                {r.label}
              </li>
            ))
          )}
        </ul>
      )}
    </div>
  )
}
