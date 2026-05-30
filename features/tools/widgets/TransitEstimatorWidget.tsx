'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import { ArrowRightIcon, MapPinIcon } from '@/components/ui/Icons'
import { COUNTRY_BY_CODE } from '@/features/tools/data/countries'
import { routeSlug } from '@/features/tools/data/routes'
import { searchPlaces, type PlaceResult } from '@/features/tools/logic/places'

const SEARCH_DEBOUNCE_MS = 350

export function TransitEstimatorWidget() {
  const [from, setFrom] = useState<PlaceResult | null>(null)
  const [to, setTo] = useState<PlaceResult | null>(null)

  // When both endpoints resolve to known countries, bridge to the static,
  // indexable country-pair SEO page where the transit estimate is shown.
  const countryLink = useMemo(() => {
    const fc = from?.countryCode
    const tc = to?.countryCode
    if (!fc || !tc || fc === tc) return null
    if (!COUNTRY_BY_CODE.has(fc) || !COUNTRY_BY_CODE.has(tc)) return null
    return {
      href: `/tools/transit-time-estimator/${routeSlug(fc, tc)}`,
      from: COUNTRY_BY_CODE.get(fc)!.name,
      to: COUNTRY_BY_CODE.get(tc)!.name,
    }
  }, [from, to])

  const buttonLabel = countryLink
    ? `See the full ${countryLink.from} → ${countryLink.to} shipping guide`
    : 'See the full shipping guide'

  return (
    <div>
      <div className="grid gap-4 sm:grid-cols-2">
        <PlaceSearch label="Ships from" value={from} onSelect={setFrom} />
        <PlaceSearch label="Ships to" value={to} onSelect={setTo} />
      </div>

      {countryLink ? (
        <Link
          href={countryLink.href}
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-orange px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-orange-dark focus:outline-none focus:ring-2 focus:ring-orange/30"
        >
          {buttonLabel}
          <ArrowRightIcon className="h-4 w-4" />
        </Link>
      ) : (
        <button
          type="button"
          disabled
          aria-disabled="true"
          className="mt-6 flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-xl border border-border bg-gray-50 px-5 py-3.5 text-sm font-semibold text-gray-400"
        >
          {buttonLabel}
          <ArrowRightIcon className="h-4 w-4" />
        </button>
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
