'use client'

import { useEffect, useRef } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { startInitialBootstrap } from './sessionBootstrap'
import { TurnstileGate } from './TurnstileGate'

export const DeviceBootstrap = () => {
  const queryClient = useQueryClient()
  const started = useRef(false)

  useEffect(() => {
    console.log('[bootstrap] DeviceBootstrap mounted')
    if (started.current) return
    started.current = true
    console.log('[bootstrap] startInitialBootstrap called')
    startInitialBootstrap(queryClient)
  }, [queryClient])

  return <TurnstileGate />
}
