'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { Select, type SelectOption } from '@/components/ui/Select'
import { Card } from '@/components/ui/Card'
import {
  estimateShippingCost,
  COST_COUNTRIES,
  COST_ZONE_LABELS,
} from '@/features/tools/logic/shippingCost'
import { SERVICE_LABELS, type ServiceTier } from '@/features/tools/logic/transit'

const COUNTRY_OPTIONS: SelectOption[] = COST_COUNTRIES.map((c) => ({
  value: c.code,
  label: c.name,
}))

const SERVICE_OPTIONS: SelectOption[] = (
  ['economy', 'standard', 'express'] as ServiceTier[]
).map((s) => ({ value: s, label: SERVICE_LABELS[s] }))

const usd = (n: number) =>
  n.toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  })

export function ShippingCostWidget() {
  const [fromCode, setFromCode] = useState('US')
  const [toCode, setToCode] = useState('GB')
  const [weight, setWeight] = useState('2')
  const [service, setService] = useState<ServiceTier>('standard')

  const result = useMemo(
    () =>
      estimateShippingCost({
        fromCode,
        toCode,
        weightKg: Number(weight),
        service,
      }),
    [fromCode, toCode, weight, service],
  )

  return (
    <div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm font-semibold text-slate">
            Ships from
          </label>
          <Select
            value={fromCode}
            onChange={setFromCode}
            options={COUNTRY_OPTIONS}
            aria-label="Origin country"
          />
        </div>
        <div>
          <label className="mb-2 block text-sm font-semibold text-slate">
            Ships to
          </label>
          <Select
            value={toCode}
            onChange={setToCode}
            options={COUNTRY_OPTIONS}
            aria-label="Destination country"
          />
        </div>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm font-semibold text-slate">
            Parcel weight (kg)
          </label>
          <input
            type="number"
            min="0"
            step="0.1"
            inputMode="decimal"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            className="w-full rounded-md border border-border bg-white px-3 py-2 text-sm text-navy placeholder:text-gray-400 focus:border-orange focus:outline-none focus:ring-2 focus:ring-orange/20"
            aria-label="Parcel weight in kilograms"
          />
        </div>
        <div>
          <label className="mb-2 block text-sm font-semibold text-slate">
            Service speed
          </label>
          <Select
            value={service}
            onChange={(v) => setService(v as ServiceTier)}
            options={SERVICE_OPTIONS}
            aria-label="Service speed"
          />
        </div>
      </div>

      {result ? (
        <Card variant="ghost" className="mt-6">
          <p className="text-center text-sm font-medium text-muted">
            Estimated shipping cost
          </p>
          <p className="mt-2 text-center text-4xl font-extrabold tracking-tight text-navy">
            {usd(result.low)} – {usd(result.high)}
          </p>
          <p className="mt-2 text-center text-sm text-muted">
            {COST_ZONE_LABELS[result.zone]} lane
            {result.distanceKm > 0
              ? ` · ~${result.distanceKm.toLocaleString('en-US')} km`
              : ' · same country'}{' '}
            · {result.billableKg} kg billable
          </p>

          <div className="mt-5 flex items-center justify-between rounded-lg bg-navy px-4 py-3 text-white">
            <span className="text-sm font-medium text-white/80">
              Typical mid-range
            </span>
            <span className="text-lg font-bold">{usd(result.mid)}</span>
          </div>
        </Card>
      ) : (
        <Card variant="ghost" className="mt-6 text-center">
          <p className="text-sm text-muted">
            Enter a positive parcel weight to estimate the cost.
          </p>
        </Card>
      )}

      <p className="mt-4 text-xs text-muted">
        Budgeting estimate only, in USD. Real prices depend on the exact carrier,
        fuel and remote-area surcharges, dimensional weight, customs handling and
        any contract discount. For heavy or bulky parcels the carrier bills the
        greater of actual and volumetric weight — check that with the{' '}
        <Link
          href="/tools/dimensional-weight-calculator"
          className="font-medium text-orange hover:underline"
        >
          dimensional weight calculator
        </Link>
        .
      </p>
    </div>
  )
}
