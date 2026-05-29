'use client'

import { useState } from 'react'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { SearchIcon } from '@/components/ui/Icons'
import { BrandLogo } from '@/components/ui/BrandLogo'

interface HeroProps {
  onTrackClick: (trackingNumber: string) => void
}

const TRUSTED_CARRIERS = [
  { name: 'DHL', domain: 'dhl.com' },
  { name: 'FedEx', domain: 'fedex.com' },
  { name: 'UPS', domain: 'ups.com' },
  { name: 'USPS', domain: 'usps.com' },
  { name: 'Royal Mail', domain: 'royalmail.com' },
  { name: 'Aramex', domain: 'aramex.com' },
]

export const Hero = ({ onTrackClick }: HeroProps) => {
  const [trackingNumber, setTrackingNumber] = useState('')
  const hasInput = trackingNumber.trim().length > 0

  const handleTrack = () => {
    if (hasInput) onTrackClick(trackingNumber)
  }

  return (
    <section
      aria-label="Track your parcels"
      className="relative overflow-hidden bg-white px-6 pb-32 pt-24 text-center md:pt-32"
    >
      {/* Bottom warm glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-0 h-[680px]"
        style={{
          background:
            'radial-gradient(ellipse 65% 100% at 50% 100%, rgba(249,115,22,0.18) 0%, rgba(249,115,22,0.06) 40%, rgba(255,255,255,0) 80%)',
        }}
      />

      <div className="relative mx-auto max-w-[820px]">
        <h1 className="mx-auto max-w-[760px] text-balance text-[44px] font-extrabold leading-[1] tracking-[-0.035em] text-navy md:text-[76px]">
          Track All Your Parcels
          <br />
          in One Place
        </h1>

        <p className="mx-auto mt-6 max-w-[560px] text-balance text-[17px] leading-[1.55] text-muted md:text-[19px]">
          One search box for{' '}
          <strong className="font-semibold text-navy">3,200+ carriers</strong>{' '}
          worldwide. Live status, route, and ETA — no signup, no ads.
        </p>

        <form
          onSubmit={(e) => {
            e.preventDefault()
            handleTrack()
          }}
          className="mx-auto mt-9 w-full max-w-[600px] rounded-[18px] bg-white p-4 shadow-[0_1px_2px_rgba(10,10,15,0.04)]"
          role="search"
          aria-label="Track a parcel"
        >
          <label
            htmlFor="hero-tracking-number"
            className="mb-2 block text-left text-[12px] font-semibold uppercase tracking-[0.14em] text-muted"
          >
            Enter your tracking number
          </label>
          <div className="flex w-full flex-col gap-2 rounded-[14px] bg-white p-1.5 shadow-[0_1px_2px_rgba(10,10,15,0.04)] sm:flex-row sm:items-center sm:gap-0 sm:border sm:border-border sm:focus-within:border-border sm:focus-within:shadow-[0_4px_14px_rgba(10,10,15,0.08)]">
            <Input
              id="hero-tracking-number"
              type="text"
              value={trackingNumber}
              onChange={(e) => setTrackingNumber(e.target.value)}
              placeholder="e.g. 1Z999AA10123456784"
              aria-label="Tracking number"
              autoComplete="off"
              spellCheck="false"
              variant="search"
              className="text-[15px] sm:px-4"
            />
            <Button type="submit" size="md" className="sm:rounded-[10px]">
              <SearchIcon width={16} height={16} strokeWidth="2.5" />
              Track
            </Button>
          </div>
        </form>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-3 gap-y-2">
          <span className="mr-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
            Works with
          </span>
          {TRUSTED_CARRIERS.map((carrier) => (
            <div
              key={carrier.name}
              className="relative h-9 w-9"
            >
              <BrandLogo
                domain={carrier.domain}
                name={carrier.name}
                size={96}
                className="h-full w-full object-contain object-center"
              />
            </div>
          ))}
          <span className="ml-1 text-[13px] text-muted">+ 3,194 more</span>
        </div>
      </div>
    </section>
  )
}
