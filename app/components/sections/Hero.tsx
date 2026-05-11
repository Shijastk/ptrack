// components/sections/Hero.tsx
'use client'

import React, { useState } from 'react'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { stats } from '@/data/stats'
import { StarIcon, SearchIcon, InfoIcon } from '@/components/ui/Icons'

interface HeroProps {
  onTrackClick: (trackingNumber: string) => void
}

export const Hero = ({ onTrackClick }: HeroProps) => {
  const [trackingNumber, setTrackingNumber] = useState('')

  const hasInput = trackingNumber.trim().length > 0

  const handleTrack = () => {
    if (hasInput) onTrackClick(trackingNumber)
  }

  return (
    <section
      className="bg-[linear-gradient(160deg,#FFF4ED_0%,#FFFFFF_50%,#F8FAFC_100%)] px-6 pb-24 pt-20 text-center"
      aria-label="Track your parcels"
    >
      <div className="mb-6 inline-flex items-center gap-1.5 rounded-full bg-orange-light px-3.5 py-1.5 text-[13px] font-semibold text-orange">
        <StarIcon className="h-3.5 w-3.5" />
        Trusted by 50,000+ users
      </div>

      <h1 className="mx-auto mb-5 max-w-[720px] text-[clamp(32px,5vw,60px)] font-extrabold leading-[1.1] tracking-[-1.5px] text-navy text-balance">
        Track All Your Parcels
        <br />
        <span className="text-orange">in One Place</span>
      </h1>

      <p className="mx-auto mb-10 max-w-[520px] text-[clamp(16px,2vw,19px)] text-muted text-pretty">
        Real-time shipment tracking from 3,200+ carriers worldwide. Never miss
        a delivery update again.
      </p>

      <form
        onSubmit={(e) => {
          e.preventDefault()
          handleTrack()
        }}
        className="mx-auto mb-14 w-full max-w-[640px] rounded-[20px] border border-border bg-white p-7 shadow-[0_12px_40px_rgba(0,0,0,.12)]"
        role="search"
        aria-label="Track a parcel"
      >
        <div className="mb-3 text-left text-[13px] font-semibold uppercase tracking-[.6px] text-muted">
          Enter your tracking number
        </div>

        <div className="flex flex-col gap-2.5 sm:flex-row">
          <Input
            type="text"
            value={trackingNumber}
            onChange={(e) => setTrackingNumber(e.target.value)}
            placeholder="e.g. 1Z999AA10123456784"
            aria-label="Tracking number"
            autoComplete="off"
            spellCheck="false"
            className="bg-bg"
          />
          <Button
            type="submit"
            size="lg"
            className={
              hasInput
                ? 'shadow-[0_4px_16px_rgba(249,115,22,0.4)]'
                : ''
            }
          >
            <SearchIcon width={17} height={17} strokeWidth="2.5" />
            Track
          </Button>
        </div>

        <div className="mt-2.5 flex items-center gap-1.5 text-left text-[12.5px] text-muted">
          <InfoIcon width={13} height={13} />
          You can paste multiple tracking numbers separated by commas
        </div>
      </form>

      <div
        className="flex flex-wrap items-center justify-center gap-10"
        aria-label="Key statistics"
      >
        {stats.map((stat, index) => (
          <React.Fragment key={stat.label}>
            <div className="text-center">
              <strong className="block text-[26px] font-extrabold tracking-[-0.5px] text-navy">
                {stat.value}
              </strong>
              <span className="text-[13px] font-medium text-muted">
                {stat.label}
              </span>
            </div>
            {index < stats.length - 1 && (
              <div
                className="h-9 w-px bg-border max-[600px]:hidden"
                role="separator"
              />
            )}
          </React.Fragment>
        ))}
      </div>
    </section>
  )
}
