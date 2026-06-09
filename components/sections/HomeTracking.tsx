'use client'

import { useMemo, useState } from 'react'
import { Hero } from '@/components/sections/Hero'
import { CarrierModal } from '@/components/sections/CarrierModal'
import { FullPageLoader } from '@/components/ui/FullPageLoader'
import {
  allCarriers,
  popularCarriers,
  type Carrier,
} from '@/features/carriers/data/carriers'
import {
  ALL_CARRIER_HAYSTACKS,
  matchHaystack,
  tokenizeQuery,
} from '@/features/carriers/utils/matchCarrier'
import { detectCarriersFromTracking } from '@/features/carriers/utils/detectCarriers'
import { useTrackingFlow } from '@/features/tracking/utils/flow'

/**
 * Client-side tracking flow for the home page: the hero input, the carrier
 * picker modal, and the submit/error/loading overlays. Kept separate so the
 * home page itself can remain a server component and server-render its static
 * marketing sections.
 */
export const HomeTracking = () => {
  const [trackingNumber, setTrackingNumber] = useState('')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedCarrier, setSelectedCarrier] = useState<Carrier | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [isNavigating, setIsNavigating] = useState(false)

  const { submit, isSubmitting } = useTrackingFlow()

  const filteredCarriers = useMemo(() => {
    const tokens = tokenizeQuery(searchQuery)
    if (tokens.length === 0) return popularCarriers
    const matches: Carrier[] = []
    for (let i = 0; i < allCarriers.length; i++) {
      if (matchHaystack(ALL_CARRIER_HAYSTACKS[i], tokens)) {
        matches.push(allCarriers[i])
        if (matches.length >= 80) break
      }
    }
    return matches
  }, [searchQuery])

  // Carriers whose tracking-number format matches what the user typed. When
  // exactly one carrier matches we treat it as confident and pre-select it.
  const detectedCarriers = useMemo(
    () => detectCarriersFromTracking(trackingNumber),
    [trackingNumber],
  )

  // Submit directly, bypassing the picker. Used when the carrier is already
  // known (a confident single-format match). Explicit args avoid relying on
  // the async state setters that run alongside the submit.
  const startTracking = async (value: string, carrier: Carrier) => {
    setTrackingNumber(value)
    setSelectedCarrier(carrier)
    setSearchQuery('')
    setError(null)
    const result = await submit({ trackingNumber: value, carrierSlug: carrier.id })
    if (result.ok) {
      setIsNavigating(true)
      return
    }
    // Fall back to the picker so the user can adjust the carrier and retry.
    setIsModalOpen(true)
    setError(result.message)
  }

  const openModal = (value: string) => {
    const detected = detectCarriersFromTracking(value)
    // Exactly one matching carrier format → confident enough to skip the picker.
    if (detected.length === 1) {
      void startTracking(value, detected[0])
      return
    }
    setTrackingNumber(value)
    setSelectedCarrier(null)
    setSearchQuery('')
    setError(null)
    setIsModalOpen(true)
  }

  const closeModal = () => setIsModalOpen(false)

  const handleTrack = async () => {
    setError(null)
    setIsModalOpen(false)
    // carrierSlug may be undefined — the backend auto-detects when omitted.
    const result = await submit({
      trackingNumber,
      carrierSlug: selectedCarrier?.id,
    })
    if (result.ok) {
      setIsNavigating(true)
      return
    }
    setIsModalOpen(true)
    setError(result.message)
  }

  return (
    <>
      <Hero onTrackClick={openModal} />

      <CarrierModal
        isOpen={isModalOpen}
        trackingNumber={trackingNumber}
        selectedCarrier={selectedCarrier}
        searchQuery={searchQuery}
        onClose={closeModal}
        onSelectCarrier={setSelectedCarrier}
        onSearchChange={setSearchQuery}
        filteredCarriers={filteredCarriers}
        detectedCarriers={detectedCarriers}
        allowAutoDetect
        onTrack={handleTrack}
        isTracking={isSubmitting || isNavigating}
      />

      {error && (
        <div
          role="alert"
          className="fixed bottom-6 left-1/2 z-[9999] -translate-x-1/2 whitespace-nowrap rounded-[10px] bg-navy px-5 py-3 text-[13.5px] font-bold text-white shadow-[0_12px_40px_rgba(0,0,0,.12)]"
        >
          {error}
        </div>
      )}

      {(isSubmitting || isNavigating) && (
        <FullPageLoader
          variant="fullscreen"
          message={
            selectedCarrier
              ? `Connecting to ${selectedCarrier.name}…`
              : 'Loading your parcel…'
          }
          hint={
            trackingNumber
              ? `Registering ${trackingNumber} with our carriers.`
              : undefined
          }
        />
      )}
    </>
  )
}
