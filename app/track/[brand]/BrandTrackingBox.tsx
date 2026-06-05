'use client'

import { useMemo, useState } from 'react'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { SearchIcon, LightningIcon } from '@/components/ui/Icons'
import { FullPageLoader } from '@/components/ui/FullPageLoader'
import { useTrackingFlow } from '@/features/tracking/utils/flow'
import { detectCarriersFromTracking } from '@/features/carriers/utils/detectCarriers'

interface BrandTrackingBoxProps {
  brandName: string
}

/**
 * Tracking box for /track/[brand] pages. The brand isn't a carrier, so the
 * carrier is auto-detected from the number's format (and the backend resolves
 * it when omitted). Surfaces the detected carrier inline before submit.
 */
export function BrandTrackingBox({ brandName }: BrandTrackingBoxProps) {
  const [trackingInput, setTrackingInput] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [isNavigating, setIsNavigating] = useState(false)
  const { submit, isSubmitting } = useTrackingFlow()
  const isBusy = isSubmitting || isNavigating

  const detected = useMemo(() => {
    const matches = detectCarriersFromTracking(trackingInput)
    return matches.length === 1 ? matches[0] : null
  }, [trackingInput])

  const handleTrack = async () => {
    const value = trackingInput.replace(/\s+/g, '')
    if (!value || isBusy) return
    setError(null)
    const result = await submit({
      trackingNumber: value,
      carrierSlug: detected?.id,
    })
    if (result.ok) {
      setIsNavigating(true)
      return
    }
    setError(result.message)
  }

  return (
    <div className="flex w-full justify-center px-6 py-8">
      <div className="w-full max-w-2xl">
        <div className="flex items-stretch gap-2 rounded-2xl border border-border bg-white p-2 shadow-sm">
          <Input
            variant="search"
            type="text"
            className="flex-1"
            placeholder={`Enter your ${brandName} tracking number`}
            value={trackingInput}
            onChange={(e) => setTrackingInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') void handleTrack()
            }}
            autoComplete="off"
            spellCheck="false"
          />

          <Button
            variant="primary"
            onClick={() => void handleTrack()}
            disabled={isBusy}
            className="shrink-0 rounded-xl px-6 py-3 text-sm"
          >
            <SearchIcon width={18} height={18} strokeWidth="2.5" />
            {isBusy ? 'TRACKING…' : 'TRACK'}
          </Button>
        </div>

        {detected && (
          <div
            className="mt-2.5 flex items-center justify-center gap-1.5 text-[12.5px] text-muted"
            aria-live="polite"
          >
            <LightningIcon width={13} height={13} className="text-orange" />
            <span>
              Detected carrier:{' '}
              <strong className="font-semibold text-navy">
                {detected.name}
              </strong>
            </span>
          </div>
        )}

        {error && (
          <p
            role="alert"
            className="mt-3 text-center text-sm font-semibold text-orange"
          >
            {error}
          </p>
        )}
      </div>

      {isBusy && (
        <FullPageLoader
          message="Loading your parcel…"
          hint={`Tracking your ${brandName} order.`}
        />
      )}
    </div>
  )
}
