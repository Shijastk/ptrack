'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { Button } from '@/components/ui/Button'
import { FullPageLoader } from '@/components/ui/FullPageLoader'
import { useTrackingFlow } from '@/features/tracking/utils/flow'

type Props = {
  trackingNumber: string
  carrierSlug: string
}

export const LegacyTrackingRedirect = ({
  trackingNumber,
  carrierSlug,
}: Props) => {
  const trackingFlow = useTrackingFlow()
  const started = useRef(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (started.current) return
    if (!trackingNumber) return
    started.current = true
    void (async () => {
      const result = await trackingFlow.submit({ trackingNumber, carrierSlug })
      if (!result.ok) setError(result.message)
    })()
  }, [trackingNumber, carrierSlug, trackingFlow])

  if (!trackingNumber) {
    return (
      <section className="mx-auto flex max-w-[640px] flex-col items-center gap-4 px-6 py-24 text-center">
        <h1 className="text-xl font-extrabold text-navy">
          No tracking number provided
        </h1>
        <p className="text-sm text-muted">
          Head back home and enter a tracking number to get started.
        </p>
        <Link href="/">
          <Button size="sm">Go home</Button>
        </Link>
      </section>
    )
  }

  if (error) {
    return (
      <section className="mx-auto flex max-w-[640px] flex-col items-center gap-4 px-6 py-24 text-center">
        <h1 className="text-xl font-extrabold text-navy">
          Could not load this parcel
        </h1>
        <p className="text-sm text-muted">{error}</p>
        <Link href="/">
          <Button size="sm">Try again</Button>
        </Link>
      </section>
    )
  }

  return (
    <section className="mx-auto flex max-w-[640px] flex-col items-center px-6 py-24">
      <FullPageLoader
        message="Loading your parcel…"
        hint={`Registering ${trackingNumber} with our carriers.`}
      />
    </section>
  )
}
