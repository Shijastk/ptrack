'use client'

import { useState } from 'react'
import { Search, ArrowRight, Check } from 'lucide-react'
import { popularCarriers } from '@/features/carriers/data/carriers'

interface HeroProps {
  onTrackClick: (trackingNumber: string) => void
}

const samples = [
  { carrier: 'FedEx', code: '1Z999AA10123456784' },
  { carrier: 'DHL', code: 'JD014600003123456789' },
  { carrier: 'UPS', code: '1ZW470A10312345678' },
]

const trustChips = [
  'Free, forever',
  'No signup',
  '3,200+ carriers',
  'Real-time scans',
]

export const Hero = ({ onTrackClick }: HeroProps) => {
  const [trackingNumber, setTrackingNumber] = useState('')
  const hasInput = trackingNumber.trim().length > 0

  const handleTrack = () => {
    if (hasInput) onTrackClick(trackingNumber)
  }

  return (
    <section
      className="relative overflow-hidden bg-white"
      aria-label="Track your parcels"
    >
      <div className="relative mx-auto max-w-[1100px] px-6 pb-24 pt-24 text-center md:pt-32">
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-bg px-3 py-1 text-[12px] text-muted">
          <span className="rounded-full bg-orange px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white">
            New
          </span>
          iOS app v2.4 — push notifications, faster scans
          <ArrowRight size={12} className="opacity-50" />
        </div>

        <h1 className="mx-auto mt-7 max-w-[860px] text-balance text-[44px] font-semibold leading-[1.02] tracking-[-0.035em] text-navy md:text-[72px]">
          The fastest way
          <br />
          <span className="text-orange">to find your parcel.</span>
        </h1>

        <p className="mx-auto mt-6 max-w-[560px] text-pretty text-[16px] leading-[1.55] text-muted md:text-[17px]">
          Real-time tracking across FedEx, UPS, DHL, USPS, BlueDart and 3,200+
          other carriers. Drop a tracking number, get every scan as it happens.
        </p>

        {/* Search */}
        <form
          onSubmit={(e) => {
            e.preventDefault()
            handleTrack()
          }}
          className="group/form relative mx-auto mt-10 w-full max-w-[640px]"
          role="search"
          aria-label="Track a parcel"
        >
          <div className="relative flex items-stretch gap-2 rounded-[14px] border border-border bg-white p-2 shadow-[0_1px_2px_rgba(16,24,40,0.04),_0_8px_24px_-12px_rgba(16,24,40,0.12)] transition-shadow duration-200 focus-within:border-navy/10 focus-within:shadow-[0_2px_4px_rgba(16,24,40,0.06),_0_16px_40px_-12px_rgba(16,24,40,0.18)]">
            <Search size={18} className="ml-3 self-center text-muted" />
            <input
              type="text"
              value={trackingNumber}
              onChange={(e) => setTrackingNumber(e.target.value)}
              placeholder="Paste tracking number…"
              aria-label="Tracking number"
              autoComplete="off"
              spellCheck="false"
              className="flex-1 bg-transparent font-mono text-[15px] tracking-wide text-navy outline-none placeholder:text-muted"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-[10px] bg-navy px-5 py-2.5 text-[13.5px] font-semibold text-white transition-colors duration-150 hover:bg-navy/90"
            >
              Track
              <ArrowRight size={14} strokeWidth={2.5} />
            </button>
          </div>
        </form>

        {/* <div className="mt-4 text-[12.5px] text-muted">
          Multiple numbers? Separate with commas.
        </div> */}

        {/* Try a sample */}
        {/* <div className="mx-auto mt-8 flex flex-wrap items-center justify-center gap-2 text-[11.5px]">
          <span className="font-mono uppercase tracking-[0.14em] text-muted">
            Try
          </span>
          {samples.map((s) => (
            <button
              key={s.code}
              type="button"
              onClick={() => setTrackingNumber(s.code)}
              className="group inline-flex items-center gap-2 rounded-full border border-border bg-white px-3 py-1.5 font-mono text-[11px] text-navy shadow-[0_1px_2px_rgba(16,24,40,0.04)] transition-all hover:border-navy/20 hover:shadow-[0_4px_12px_-4px_rgba(16,24,40,0.12)]"
            >
              <span className="text-[10px] font-semibold uppercase tracking-[0.1em] text-muted group-hover:text-orange">
                {s.carrier}
              </span>
              <span className="tabular-nums">{s.code}</span>
            </button>
          ))}
        </div> */}

        {/* Trust chips */}
        <ul
          className="mt-9 flex flex-wrap items-center justify-center gap-x-6 gap-y-2"
          aria-label="Service highlights"
        >
          {trustChips.map((c) => (
            <li
              key={c}
              className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-muted"
            >
              <Check size={13} strokeWidth={3} className="text-green" />
              {c}
            </li>
          ))}
        </ul>

        {/* Live activity */}
        {/* <div className="mx-auto mt-8 inline-flex items-center gap-2 rounded-full border border-border bg-white px-3.5 py-1.5 text-[12px] text-muted shadow-[0_1px_2px_rgba(16,24,40,0.03)]">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-green" />
          </span>
          <span className="font-mono uppercase tracking-[0.14em]">
            <span className="font-semibold text-navy tabular-nums">
              47,283
            </span>{' '}
            parcels tracking now
          </span>
        </div> */}

        {/* Carrier avatars */}
        <div className="mt-10 flex items-center justify-center gap-3">
          <div className="flex -space-x-2">
            {popularCarriers.slice(0, 4).map((c) => (
              <div
                key={c.id}
                title={c.name}
                className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full border border-border bg-white [&_img]:h-full [&_img]:w-full [&_img]:object-cover"
              >
                {c.logo}
              </div>
            ))}
            {/* <div className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-white text-[16px] font-medium text-navy">
              +
            </div> */}
          </div>
          <span className="text-[13px] text-muted">
            and{' '}
            <span className="font-semibold text-navy">3,200+ carriers</span>{' '}
            supported
          </span>
        </div>
      </div>
    </section>
  )
}
