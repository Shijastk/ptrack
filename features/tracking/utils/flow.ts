'use client'

import { useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { useQueryClient } from '@tanstack/react-query'
import { listParcels } from '@/shared/api/endpoints/parcels'
import { isApiError } from '@/shared/api/errors'
import { ensureSession } from '@/shared/bootstrap/sessionBootstrap'
import { useRegisterParcel } from '@/features/tracking/queries/useRegisterParcel'
import { queryKeys } from '@/shared/query/keys'
import { carrierSlugToCode } from './mapCarrier'

export type TrackingFlowInput = {
  trackingNumber: string
  carrierSlug?: string | null
}

export type TrackingFlowResult =
  | { ok: true; parcelId: string }
  | { ok: false; reason: 'unauth' | 'unknown'; message: string }

const findExistingParcelId = async (
  trackingNumber: string,
): Promise<string | null> => {
  // Naive lookup: first page covers most cases; can be paginated later.
  try {
    const page = await listParcels({ page: 1, limit: 50 })
    const match = page.items.find(
      (p) => p.trackingNumber.toLowerCase() === trackingNumber.toLowerCase(),
    )
    return match?.parcelId ?? null
  } catch {
    return null
  }
}

export const useTrackingFlow = () => {
  const router = useRouter()
  const queryClient = useQueryClient()
  const registerParcel = useRegisterParcel()

  const submit = useCallback(
    async (input: TrackingFlowInput): Promise<TrackingFlowResult> => {
      const trackingNumber = input.trackingNumber.replace(/\s+/g, '')
      if (!trackingNumber) {
        return { ok: false, reason: 'unknown', message: 'Enter a tracking number first' }
      }

      const status = await ensureSession(queryClient)
      if (status === 'unauth') {
        return {
          ok: false,
          reason: 'unauth',
          message: "Couldn't start tracking — please reload and try again",
        }
      }

      const carrierCode = carrierSlugToCode(input.carrierSlug)

      try {
        const parcel = await registerParcel.mutateAsync({
          trackingNumber,
          carrierCode,
          sendAlerts: false,
        })
        router.push(`/tracking/${parcel.parcelId}`)
        return { ok: true, parcelId: parcel.parcelId }
      } catch (err) {
        if (!isApiError(err)) {
          return { ok: false, reason: 'unknown', message: 'Tracking failed' }
        }
        if (err.code === 'RESOURCE_CONFLICT') {
          const existingId = await findExistingParcelId(trackingNumber)
          if (existingId) {
            router.push(`/tracking/${existingId}`)
            return { ok: true, parcelId: existingId }
          }
          return {
            ok: false,
            reason: 'unknown',
            message: 'You already track this number',
          }
        }
        if (err.code === 'VALIDATION_ERROR') {
          const first = err.errors?.[0]
          return {
            ok: false,
            reason: 'unknown',
            message: first?.message ?? 'Invalid tracking number',
          }
        }
        if (err.code === 'UNAUTHORIZED') {
          queryClient.removeQueries({ queryKey: queryKeys.users.profile() })
          return {
            ok: false,
            reason: 'unauth',
            message: 'Session expired — please reload',
          }
        }
        return {
          ok: false,
          reason: 'unknown',
          message: err.message || 'Tracking failed',
        }
      }
    },
    [router, queryClient, registerParcel],
  )

  return {
    submit,
    isSubmitting: registerParcel.isPending,
  }
}
