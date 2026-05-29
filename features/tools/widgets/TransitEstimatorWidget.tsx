'use client'

import { useEffect, useMemo, useState } from 'react'
import { Select, type SelectOption } from '@/components/ui/Select'
import { Card } from '@/components/ui/Card'
import { COUNTRIES } from '@/features/tools/data/countries'
import {
  countryPoint,
  estimateTransitFromPoints,
  geocodePostcode,
  LANE_LABELS,
  SERVICE_LABELS,
  type Point,
  type ServiceTier,
  type TransitEstimate,
} from '@/features/tools/logic/transit'

const COUNTRY_OPTIONS: SelectOption[] = COUNTRIES.map((c) => ({
  value: c.code,
  label: c.name,
}))

const SERVICE_OPTIONS: SelectOption[] = (
  Object.keys(SERVICE_LABELS) as ServiceTier[]
).map((tier) => ({ value: tier, label: SERVICE_LABELS[tier] }))

const POSTCODE_DEBOUNCE_MS = 400

function usePoint(country: string, postcode: string): {
  point: Point | null
  resolving: boolean
  postcodeError: boolean
} {
  const [resolved, setResolved] = useState<Point | null>(null)
  const [resolving, setResolving] = useState(false)
  const [postcodeError, setPostcodeError] = useState(false)

  useEffect(() => {
    const pc = postcode.trim()
    if (!pc) {
      setResolved(null)
      setResolving(false)
      setPostcodeError(false)
      return
    }
    const controller = new AbortController()
    const t = setTimeout(async () => {
      setResolving(true)
      const point = await geocodePostcode(country, pc, controller.signal)
      if (controller.signal.aborted) return
      setResolved(point)
      setPostcodeError(!point)
      setResolving(false)
    }, POSTCODE_DEBOUNCE_MS)
    return () => {
      clearTimeout(t)
      controller.abort()
    }
  }, [country, postcode])

  const point = resolved ?? countryPoint(country)
  return { point, resolving, postcodeError }
}

function formatDistance(km: number): string {
  if (km < 1) return '< 1 km'
  if (km < 100) return `${km.toFixed(0)} km`
  return `${Math.round(km).toLocaleString()} km`
}

export function TransitEstimatorWidget() {
  const [from, setFrom] = useState('US')
  const [to, setTo] = useState('GB')
  const [fromPostcode, setFromPostcode] = useState('')
  const [toPostcode, setToPostcode] = useState('')
  const [service, setService] = useState<ServiceTier>('standard')

  const fromState = usePoint(from, fromPostcode)
  const toState = usePoint(to, toPostcode)

  const estimate: TransitEstimate | null = useMemo(() => {
    if (!fromState.point || !toState.point) return null
    return estimateTransitFromPoints(fromState.point, toState.point, service)
  }, [fromState.point, toState.point, service])

  const usingPostcode =
    fromState.point?.source === 'postcode' ||
    toState.point?.source === 'postcode'

  return (
    <div>
      <div className="grid gap-4 sm:grid-cols-2">
        <CountryBlock
          label="Ships from"
          country={from}
          onCountryChange={(v) => {
            setFrom(v)
            if (v !== 'IN') setFromPostcode('')
          }}
          postcode={fromPostcode}
          onPostcodeChange={setFromPostcode}
          resolving={fromState.resolving}
          error={fromState.postcodeError}
          resolvedLabel={
            fromState.point?.source === 'postcode'
              ? fromState.point.label
              : undefined
          }
        />
        <CountryBlock
          label="Ships to"
          country={to}
          onCountryChange={(v) => {
            setTo(v)
            if (v !== 'IN') setToPostcode('')
          }}
          postcode={toPostcode}
          onPostcodeChange={setToPostcode}
          resolving={toState.resolving}
          error={toState.postcodeError}
          resolvedLabel={
            toState.point?.source === 'postcode'
              ? toState.point.label
              : undefined
          }
        />
      </div>

      <div className="mt-4">
        <label className="mb-2 block text-sm font-semibold text-slate">
          Shipping speed
        </label>
        <Select
          value={service}
          onChange={(v) => setService(v as ServiceTier)}
          options={SERVICE_OPTIONS}
          aria-label="Shipping speed"
        />
      </div>

      <Card variant="ghost" className="mt-6 text-center">
        <p className="text-sm font-medium text-muted">Estimated transit time</p>
        {estimate ? (
          <>
            <p className="mt-2 text-4xl font-extrabold tracking-tight text-navy">
              {estimate.minDays}–{estimate.maxDays}
              <span className="ml-2 text-lg font-semibold text-slate">
                business days
              </span>
            </p>
            <p className="mt-2 text-sm text-muted">
              {LANE_LABELS[estimate.lane]} · ~{formatDistance(estimate.distanceKm)}
              {usingPostcode ? ' · postcode-level' : ' · country centroids'}
            </p>
          </>
        ) : (
          <p className="mt-2 text-sm text-muted">Pick an origin and destination.</p>
        )}
      </Card>

      <p className="mt-4 text-xs text-muted">
        Estimated from great-circle distance and a tier-specific average speed.
        Customs clearance, holidays and remote areas can add time. Not a quote.
      </p>
    </div>
  )
}

/* -------------------------------------------------------------------------- */

interface CountryBlockProps {
  label: string
  country: string
  onCountryChange: (v: string) => void
  postcode: string
  onPostcodeChange: (v: string) => void
  resolving: boolean
  error: boolean
  resolvedLabel?: string
}

function CountryBlock({
  label,
  country,
  onCountryChange,
  postcode,
  onPostcodeChange,
  resolving,
  error,
  resolvedLabel,
}: CountryBlockProps) {
  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-slate">
        {label}
      </label>
      <Select
        value={country}
        onChange={onCountryChange}
        options={COUNTRY_OPTIONS}
        aria-label={`${label} country`}
      />
      {country === 'IN' && (
        <div className="mt-2">
          <input
            type="text"
            value={postcode}
            onChange={(e) => onPostcodeChange(e.target.value)}
            placeholder="Pincode (optional)"
            aria-label={`${label} pincode`}
            className="w-full rounded-md border border-border bg-white px-3 py-2 text-sm text-navy placeholder:text-gray-400 focus:border-orange focus:outline-none focus:ring-2 focus:ring-orange/20"
          />
          <p className="mt-1 min-h-[1.1em] text-[11px]">
            {resolving ? (
              <span className="text-muted">Looking up pincode…</span>
            ) : error ? (
              <span className="text-orange-dark">
                Pincode not found — using country centroid.
              </span>
            ) : resolvedLabel ? (
              <span className="text-green">✓ {resolvedLabel}</span>
            ) : (
              <span className="text-gray-400">
                Skip for a country-level estimate.
              </span>
            )}
          </p>
        </div>
      )}
    </div>
  )
}
