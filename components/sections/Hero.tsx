'use client'

import React, { useState } from 'react'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { PageHero } from '@/components/ui/PageHero'
import { stats } from '@/shared/data/stats'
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
    <PageHero
      ariaLabel="Track your parcels"
      className="flex min-h-screen flex-col items-center justify-center pb-24 pt-20"
      tag="Trusted by 50,000+ users"
      tagIcon={<StarIcon className="h-3.5 w-3.5" />}
      title="Track All Your Parcels"
      titleAccent="in One Place"
      accentTag="span"
      accentSeparator={<br />}
      titleClassName="text-3xl md:text-5xl"
      description="Real-time shipment tracking from 3,200+ carriers worldwide. Never miss a delivery update again."
      descriptionClassName="mb-10"
    >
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
              <strong className="block text-2xl font-extrabold tracking-[-0.5px] text-navy">
                {stat.value}
              </strong>
              <span className="text-[11px] font-medium text-muted">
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
    </PageHero>
  )
}
