'use client'

import { useMemo, useState } from 'react'
import { Select, type SelectOption } from '@/components/ui/Select'
import { Card } from '@/components/ui/Card'
import {
  calculateDimWeight,
  CARRIERS,
  CARRIER_BY_ID,
  CARRIER_CATEGORY_LABELS,
  UNIT_LABELS,
  type CarrierDef,
  type Unit,
} from '@/features/tools/logic/dimWeight'

// Group carriers by category and prefix labels — Select doesn't support
// optgroup, so we flatten into a single sorted list with category prefixes.
const CARRIER_OPTIONS: SelectOption[] = (() => {
  const order: CarrierDef['category'][] = [
    'express',
    'postal',
    'regional',
    'custom',
  ]
  const out: SelectOption[] = []
  for (const cat of order) {
    const group = CARRIERS.filter((c) => c.category === cat)
    for (const c of group) {
      out.push({
        value: c.id,
        label: `${CARRIER_CATEGORY_LABELS[cat]} · ${c.name}`,
      })
    }
  }
  return out
})()

const UNIT_OPTIONS: SelectOption[] = [
  { value: 'imperial', label: 'Imperial (in, lb)' },
  { value: 'metric', label: 'Metric (cm, kg)' },
]

export function DimensionalWeightWidget() {
  const [unit, setUnit] = useState<Unit>('imperial')
  const [carrierId, setCarrierId] = useState<string>('ups')
  const [length, setLength] = useState('12')
  const [width, setWidth] = useState('10')
  const [height, setHeight] = useState('6')
  const [actualWeight, setActualWeight] = useState('3')
  const [customDivisor, setCustomDivisor] = useState('139')

  const carrier = CARRIER_BY_ID.get(carrierId) ?? CARRIERS[0]
  const isCustom = carrier.id === 'custom'

  const divisor = isCustom
    ? Number(customDivisor)
    : unit === 'imperial'
      ? carrier.imperial
      : carrier.metric

  const result = useMemo(
    () =>
      calculateDimWeight(
        Number(length),
        Number(width),
        Number(height),
        Number(actualWeight),
        divisor,
        unit,
      ),
    [length, width, height, actualWeight, divisor, unit],
  )

  const labels = UNIT_LABELS[unit]
  const dimWasBigger =
    result &&
    result.billableWeight === result.dimWeight &&
    result.dimWeight > result.actualWeight

  return (
    <div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm font-semibold text-slate">
            Carrier
          </label>
          <Select
            value={carrierId}
            onChange={setCarrierId}
            options={CARRIER_OPTIONS}
            aria-label="Carrier"
          />
          {carrier.note && !isCustom && (
            <p className="mt-1.5 text-[11px] text-muted">{carrier.note}</p>
          )}
        </div>
        <div>
          <label className="mb-2 block text-sm font-semibold text-slate">
            Units
          </label>
          <Select
            value={unit}
            onChange={(v) => setUnit(v as Unit)}
            options={UNIT_OPTIONS}
            aria-label="Units"
          />
        </div>
      </div>

      {isCustom && (
        <div className="mt-3">
          <label className="mb-2 block text-sm font-semibold text-slate">
            Divisor ({unit === 'imperial' ? 'in³ / lb' : 'cm³ / kg'})
          </label>
          <input
            type="number"
            min="1"
            step="1"
            value={customDivisor}
            onChange={(e) => setCustomDivisor(e.target.value)}
            className="w-full rounded-md border border-border bg-white px-3 py-2 text-sm text-navy placeholder:text-gray-400 focus:border-orange focus:outline-none focus:ring-2 focus:ring-orange/20"
          />
          <p className="mt-1.5 text-[11px] text-muted">
            Enter the divisor from your contracted rate card. Common values:{' '}
            {unit === 'imperial' ? '139, 166, 194' : '4000, 5000, 6000'}.
          </p>
        </div>
      )}

      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <DimInput
          label={`Length (${labels.length})`}
          value={length}
          onChange={setLength}
        />
        <DimInput
          label={`Width (${labels.length})`}
          value={width}
          onChange={setWidth}
        />
        <DimInput
          label={`Height (${labels.length})`}
          value={height}
          onChange={setHeight}
        />
      </div>

      <div className="mt-3">
        <DimInput
          label={`Actual weight (${labels.weight})`}
          value={actualWeight}
          onChange={setActualWeight}
        />
      </div>

      {result ? (
        <Card variant="ghost" className="mt-6 text-center">
          <p className="text-sm font-medium text-muted">Billable weight</p>
          <p className="mt-2 text-4xl font-extrabold tracking-tight text-navy">
            {result.billableWeight.toFixed(2)}
            <span className="ml-2 text-lg font-semibold text-slate">
              {result.weightUnit}
            </span>
          </p>
          <p className="mt-2 text-sm text-muted">
            {dimWasBigger
              ? `Dimensional weight is higher — ${carrier.name} will bill on ${result.dimWeight.toFixed(2)} ${result.weightUnit}.`
              : `Actual weight is higher — ${carrier.name} will bill on ${result.actualWeight.toFixed(2)} ${result.weightUnit}.`}
          </p>
          <div className="mt-4 grid grid-cols-3 gap-2 border-t border-border pt-3 text-[12px]">
            <Stat
              label="Volume"
              value={`${Math.round(result.volume).toLocaleString()} ${labels.length}³`}
            />
            <Stat
              label="DIM weight"
              value={`${result.dimWeight.toFixed(2)} ${result.weightUnit}`}
            />
            <Stat label="Divisor" value={String(divisor)} />
          </div>
        </Card>
      ) : (
        <Card variant="ghost" className="mt-6 text-center">
          <p className="text-sm text-muted">
            Enter positive numbers in every field.
          </p>
        </Card>
      )}

      <p className="mt-4 text-xs text-muted">
        Divisors above are the published retail rates from each carrier&rsquo;s
        documentation. Contract customers often have softer divisors — pick
        &ldquo;Custom&rdquo; and enter your own.
      </p>
    </div>
  )
}

function DimInput({
  label,
  value,
  onChange,
}: {
  label: string
  value: string
  onChange: (v: string) => void
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-slate">
        {label}
      </label>
      <input
        type="number"
        min="0"
        step="0.1"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-md border border-border bg-white px-3 py-2 text-sm text-navy placeholder:text-gray-400 focus:border-orange focus:outline-none focus:ring-2 focus:ring-orange/20"
      />
    </div>
  )
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-[10px] font-semibold uppercase tracking-wide text-gray-400">
        {label}
      </div>
      <div className="mt-0.5 font-mono text-[12.5px] font-semibold text-navy">
        {value}
      </div>
    </div>
  )
}
