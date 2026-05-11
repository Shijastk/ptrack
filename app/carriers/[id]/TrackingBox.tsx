'use client'

import { useState } from 'react'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { SearchIcon } from '@/components/ui/Icons'

interface TrackingBoxProps {
  carrierName: string
}

export function TrackingBox({ carrierName }: TrackingBoxProps) {
  const [trackingInput, setTrackingInput] = useState('')

  const handleTrack = () => {
    const value = trackingInput.trim()
    if (!value) return
    alert(`Tracking with ${carrierName}:\n${value}`)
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
              if (e.key === 'Enter') handleTrack()
            }}
            autoComplete="off"
            spellCheck="false"
          />

          <Button
            variant="primary"
            onClick={handleTrack}
            className="shrink-0 rounded-xl px-6 py-3 text-sm"
          >
            <SearchIcon width={18} height={18} strokeWidth="2.5" />
            TRACK
          </Button>
        </div>
      </div>
    </div>
  )
}