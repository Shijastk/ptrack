'use client'

import { useMemo, useState } from 'react'
import { Select, type SelectOption } from '@/components/ui/Select'
import { Card } from '@/components/ui/Card'
import {
  estimateLandedCost,
  DUTY_COUNTRIES,
  DUTY_CATEGORIES,
} from '@/features/tools/logic/customsDuty'

const COUNTRY_OPTIONS: SelectOption[] = DUTY_COUNTRIES.map((c) => ({
  value: c.code,
  label: c.name,
}))

const CATEGORY_OPTIONS: SelectOption[] = DUTY_CATEGORIES.map((c) => ({
  value: c.id,
  label: c.label,
}))

const usd = (n: number) =>
  n.toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 2,
  })

const pct = (n: number) => `${(n * 100).toFixed(n * 100 < 1 ? 1 : 0)}%`

export function CustomsDutyWidget() {
  const [countryCode, setCountryCode] = useState('GB')
  const [categoryId, setCategoryId] = useState('clothing')
  const [itemValue, setItemValue] = useState('250')
  const [shipping, setShipping] = useState('20')

  const result = useMemo(
    () =>
      estimateLandedCost({
        itemValue: Number(itemValue),
        shipping: Number(shipping),
        countryCode,
        categoryId,
      }),
    [itemValue, shipping, countryCode, categoryId],
  )

  return (
    <div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm font-semibold text-slate">
            Destination country
          </label>
          <Select
            value={countryCode}
            onChange={setCountryCode}
            options={COUNTRY_OPTIONS}
            aria-label="Destination country"
          />
        </div>
        <div>
          <label className="mb-2 block text-sm font-semibold text-slate">
            Product category
          </label>
          <Select
            value={categoryId}
            onChange={setCategoryId}
            options={CATEGORY_OPTIONS}
            aria-label="Product category"
          />
        </div>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <MoneyInput
          label="Item value (USD)"
          value={itemValue}
          onChange={setItemValue}
        />
        <MoneyInput
          label="Shipping cost (USD)"
          value={shipping}
          onChange={setShipping}
        />
      </div>

      {result ? (
        <Card variant="ghost" className="mt-6">
          <p className="text-center text-sm font-medium text-muted">
            Estimated landed cost
          </p>
          <p className="mt-2 text-center text-4xl font-extrabold tracking-tight text-navy">
            {usd(result.landedCost)}
          </p>
          <p className="mt-2 text-center text-sm text-muted">
            {usd(result.totalCharges)} in duty &amp; tax on a{' '}
            {usd(result.itemValue)} order
            {result.totalCharges > 0
              ? ` — about ${pct(result.effectiveRate)} on top.`
              : '.'}
          </p>

          <div className="mt-5 flex flex-col gap-2 border-t border-border pt-4 text-sm">
            <Row label="Item value" value={usd(result.itemValue)} />
            <Row label="Shipping" value={usd(result.shipping)} />
            <Row
              label={`Import duty (${pct(result.dutyRate)})`}
              value={result.dutyExempt ? 'Exempt' : usd(result.duty)}
              muted={result.dutyExempt}
            />
            <Row
              label={`${result.taxLabel} (${pct(result.taxRate)})`}
              value={
                result.taxExempt || result.taxRate === 0
                  ? result.taxRate === 0
                    ? 'None'
                    : 'Exempt'
                  : usd(result.tax)
              }
              muted={result.taxExempt || result.taxRate === 0}
            />
            <div className="mt-1 flex items-center justify-between border-t border-border pt-3 font-bold text-navy">
              <span>Total landed cost</span>
              <span>{usd(result.landedCost)}</span>
            </div>
          </div>

          {(result.dutyExempt || result.taxExempt) && (
            <p className="mt-4 rounded-lg bg-green-bg px-3 py-2 text-center text-[13px] font-medium text-green">
              {result.dutyExempt && result.taxExempt
                ? 'Under this country’s de-minimis threshold — likely no duty or tax due.'
                : result.dutyExempt
                  ? 'Under the duty de-minimis — likely no import duty, but tax may still apply.'
                  : 'Tax-exempt at this value.'}
            </p>
          )}
        </Card>
      ) : (
        <Card variant="ghost" className="mt-6 text-center">
          <p className="text-sm text-muted">
            Enter a positive item value to estimate duty and tax.
          </p>
        </Card>
      )}

      <p className="mt-4 text-xs text-muted">
        Estimate only. Actual charges depend on the exact commodity (HS) code,
        country-of-origin trade agreements, and carrier brokerage fees. Values
        are in USD; de-minimis thresholds are approximate USD equivalents.
      </p>
    </div>
  )
}

function MoneyInput({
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
        step="0.01"
        inputMode="decimal"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-md border border-border bg-white px-3 py-2 text-sm text-navy placeholder:text-gray-400 focus:border-orange focus:outline-none focus:ring-2 focus:ring-orange/20"
      />
    </div>
  )
}

function Row({
  label,
  value,
  muted = false,
}: {
  label: string
  value: string
  muted?: boolean
}) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-slate">{label}</span>
      <span className={muted ? 'text-muted' : 'font-semibold text-navy'}>
        {value}
      </span>
    </div>
  )
}
