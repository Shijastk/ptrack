'use client'

import { useState } from 'react'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { SearchIcon } from '@/components/ui/Icons'
import { FullPageLoader } from '@/components/ui/FullPageLoader'
import { useTrackingFlow } from '@/features/tracking/utils/flow'

interface TrackingBoxProps {
  carrierName: string
  carrierSlug: string
}

export function TrackingBox({ carrierName, carrierSlug }: TrackingBoxProps) {
  const [trackingInput, setTrackingInput] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [isNavigating, setIsNavigating] = useState(false)
  const { submit, isSubmitting } = useTrackingFlow()
  const isBusy = isSubmitting || isNavigating

  const handleTrack = async () => {
    const value = trackingInput.replace(/\s+/g, '')
    if (!value || isBusy) return
    setError(null)
    const result = await submit({ trackingNumber: value, carrierSlug })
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
            placeholder={`Enter your ${carrierName} tracking number`}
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
        {error && (
          <p role="alert" className="mt-3 text-center text-sm font-semibold text-orange">
            {error}
          </p>
        )}
      </div>

      {isBusy && (
        <FullPageLoader
          message="Loading your parcel…"
          hint={`Registering ${trackingInput.replace(/\s+/g, '')} with ${carrierName}.`}
        />
      )}
    </div>
  )
}
