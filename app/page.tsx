'use client'

import { useMemo, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Hero } from '@/components/sections/Hero'
import { HowItWorks } from '@/components/sections/HowItWorks'
import { Features } from '@/components/sections/Features'
import { Carriers } from '@/components/sections/Carriers'
import { CarrierTracking } from '@/components/sections/CarrierTracking'
import { OrderTracking } from '@/components/sections/OrderTracking'
import { AppDownload } from '@/components/sections/AppDownload'
import { CarrierModal } from '@/components/sections/CarrierModal'
import { allCarriers, type Carrier } from '@/data/carriers'

export default function Home() {
  const router = useRouter()
  const [trackingNumber, setTrackingNumber] = useState('')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedCarrier, setSelectedCarrier] = useState<Carrier | null>(null)
  const [searchQuery, setSearchQuery] = useState('')

  const filteredCarriers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    if (!q) return allCarriers
    return allCarriers.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.country?.toLowerCase().includes(q),
    )
  }, [searchQuery])

  const openModal = (value: string) => {
    setTrackingNumber(value)
    setSelectedCarrier(null)
    setSearchQuery('')
    setIsModalOpen(true)
  }

  const closeModal = () => setIsModalOpen(false)

  const handleTrack = () => {
    if (!selectedCarrier) return
    closeModal()
    const params = new URLSearchParams({
      number: trackingNumber,
      carrier: selectedCarrier.id,
    })
    router.push(`/tracking?${params.toString()}`)
  }

  return (
    <>
      <Hero onTrackClick={openModal} />
      <HowItWorks />
      <Features />
      <Carriers />
      <CarrierTracking />
      <OrderTracking />
      <AppDownload />

      <CarrierModal
        isOpen={isModalOpen}
        trackingNumber={trackingNumber}
        selectedCarrier={selectedCarrier}
        searchQuery={searchQuery}
        onClose={closeModal}
        onSelectCarrier={setSelectedCarrier}
        onSearchChange={setSearchQuery}
        filteredCarriers={filteredCarriers}
        onTrack={handleTrack}
      />
    </>
  )
}
