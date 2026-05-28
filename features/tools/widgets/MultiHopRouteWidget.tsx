'use client'

import { useMemo, useState } from 'react'
import { Select, type SelectOption } from '@/components/ui/Select'
import { COUNTRIES } from '@/features/tools/data/countries'
import {
  countryPoint,
  estimateTransitFromPoints,
  haversineKm,
  LANE_LABELS,
  SERVICE_LABELS,
  type ServiceTier,
} from '@/features/tools/logic/transit'
import { PlusIcon, CloseIcon, MapPinIcon } from '@/components/ui/Icons'

const COUNTRY_OPTIONS: SelectOption[] = COUNTRIES.map((c) => ({
  value: c.code,
  label: c.name,
}))

const SERVICE_OPTIONS: SelectOption[] = (
  Object.keys(SERVICE_LABELS) as ServiceTier[]
).map((tier) => ({ value: tier, label: SERVICE_LABELS[tier] }))

const MAX_STOPS = 8
const MIN_STOPS = 2

function formatDistance(km: number): string {
  if (km < 100) return `${km.toFixed(0)} km`
  return `${Math.round(km).toLocaleString()} km`
}

function stopRole(index: number, total: number): string {
  if (index === 0) return 'Origin'
  if (index === total - 1) return 'Destination'
  return `Hub ${index}`
}

export function MultiHopRouteWidget() {
  const [stops, setStops] = useState<string[]>(['US', 'DE', 'IN'])
  const [service, setService] = useState<ServiceTier>('standard')

  const setStop = (index: number, code: string) => {
    setStops((prev) => prev.map((s, i) => (i === index ? code : s)))
  }
  const addStop = () => {
    if (stops.length >= MAX_STOPS) return
    setStops((prev) => [...prev, 'GB'])
  }
  const removeStop = (index: number) => {
    if (stops.length <= MIN_STOPS) return
    setStops((prev) => prev.filter((_, i) => i !== index))
  }

  const legs = useMemo(() => {
    return stops.slice(0, -1).map((from, i) => {
      const to = stops[i + 1]
      const fromPoint = countryPoint(from)
      const toPoint = countryPoint(to)
      if (!fromPoint || !toPoint) return null
      const km = haversineKm(fromPoint, toPoint)
      const estimate = estimateTransitFromPoints(fromPoint, toPoint, service)
      return {
        from,
        to,
        fromName: fromPoint.label ?? from,
        toName: toPoint.label ?? to,
        km,
        ...estimate,
      }
    })
  }, [stops, service])

  const totals = useMemo(() => {
    const valid = legs.filter((l): l is NonNullable<typeof l> => l !== null)
    return {
      distance: valid.reduce((sum, l) => sum + l.km, 0),
      minDays: valid.reduce((sum, l) => sum + l.minDays, 0),
      maxDays: valid.reduce((sum, l) => sum + l.maxDays, 0),
      validLegs: valid.length,
    }
  }, [legs])

  return (
    <div>
      <div className="relative">
        <div
          className="absolute left-[14px] top-3 bottom-3 w-px bg-gradient-to-b from-orange/30 via-orange/30 to-orange/10"
          aria-hidden="true"
        />

        <ol className="relative space-y-3">
          {stops.map((code, i) => {
            const role = stopRole(i, stops.length)
            const isEndpoint = i === 0 || i === stops.length - 1
            return (
              <li key={i} className="flex items-start gap-3">
                <span
                  className={`relative z-10 mt-2 flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${
                    isEndpoint
                      ? 'bg-orange text-white shadow-sm'
                      : 'bg-white text-orange ring-2 ring-orange/40'
                  } text-[12px] font-bold`}
                >
                  {isEndpoint ? (
                    <MapPinIcon className="h-3.5 w-3.5" strokeWidth={2.5} />
                  ) : (
                    i + 1
                  )}
                </span>

                <div className="flex-1">
                  <div className="mb-1 flex items-center justify-between">
                    <span className="text-[11px] font-semibold uppercase tracking-widest text-muted">
                      {role}
                    </span>
                    {!isEndpoint && (
                      <button
                        type="button"
                        onClick={() => removeStop(i)}
                        aria-label={`Remove ${role}`}
                        className="inline-flex items-center gap-1 text-[11px] font-medium text-muted hover:text-orange"
                      >
                        <CloseIcon className="h-3 w-3" strokeWidth={2.5} />
                        Remove
                      </button>
                    )}
                  </div>
                  <Select
                    value={code}
                    onChange={(v) => setStop(i, v)}
                    options={COUNTRY_OPTIONS}
                    aria-label={role}
                  />
                </div>
              </li>
            )
          })}
        </ol>
      </div>

      <button
        type="button"
        onClick={addStop}
        disabled={stops.length >= MAX_STOPS}
        className="mt-4 ml-[38px] inline-flex items-center gap-1.5 rounded-full bg-orange-light px-3.5 py-1.5 text-[13px] font-semibold text-orange hover:bg-orange hover:text-white disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-orange-light disabled:hover:text-orange"
      >
        <PlusIcon className="h-3.5 w-3.5" strokeWidth={2.5} />
        Add a hub
      </button>

      <div className="mt-6 border-t border-border pt-5">
        <label className="mb-2 block text-[11px] font-semibold uppercase tracking-widest text-muted">
          Shipping speed
        </label>
        <Select
          value={service}
          onChange={(v) => setService(v as ServiceTier)}
          options={SERVICE_OPTIONS}
          aria-label="Shipping speed"
        />
      </div>

      {totals.validLegs > 0 && (
        <div className="mt-6 overflow-hidden rounded-2xl bg-navy text-white">
          <div className="p-6 text-center">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-orange">
              Estimated total transit
            </p>
            <p className="mt-2 text-5xl font-extrabold tracking-tight">
              {totals.minDays}–{totals.maxDays}
              <span className="ml-2 text-base font-semibold text-white/70">
                business days
              </span>
            </p>
            <div className="mt-3 inline-flex items-center gap-2 text-[13px] text-white/70">
              <span>{totals.validLegs} leg{totals.validLegs === 1 ? '' : 's'}</span>
              <span className="text-white/30">•</span>
              <span>~{formatDistance(totals.distance)} total</span>
            </div>
          </div>
        </div>
      )}

      {legs.length > 0 && (
        <div className="mt-5">
          <div className="mb-2 text-[11px] font-semibold uppercase tracking-widest text-muted">
            Leg breakdown
          </div>
          <div className="space-y-1.5">
            {legs.map((leg, i) =>
              leg ? (
                <div
                  key={i}
                  className="flex items-center justify-between rounded-lg bg-gray-50 px-3 py-2.5 text-[13px]"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="font-semibold text-navy truncate">
                      {leg.fromName}
                    </span>
                    <span className="text-orange">→</span>
                    <span className="font-semibold text-navy truncate">
                      {leg.toName}
                    </span>
                  </div>
                  <div className="flex shrink-0 items-center gap-3 text-muted">
                    <span>{formatDistance(leg.km)}</span>
                    <span className="rounded-full bg-orange-light px-2 py-0.5 text-[12px] font-semibold text-orange">
                      {leg.minDays}–{leg.maxDays}d
                    </span>
                    <span className="hidden text-[11px] sm:inline">
                      {LANE_LABELS[leg.lane]}
                    </span>
                  </div>
                </div>
              ) : null,
            )}
          </div>
        </div>
      )}

      <p className="mt-4 text-xs text-muted">
        Each leg is estimated from great-circle distance and a tier-specific
        speed. Totals are the sum of all legs and don&rsquo;t include time held
        at hubs for sorting or customs. Not a quote.
      </p>
    </div>
  )
}
