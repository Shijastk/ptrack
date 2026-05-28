'use client'

import { useEffect, useState } from 'react'
import { Select, type SelectOption } from '@/components/ui/Select'
import { Card } from '@/components/ui/Card'
import {
  convertCurrency,
  CURRENCIES,
  type FxQuote,
} from '@/features/tools/logic/currency'

const CURRENCY_OPTIONS: SelectOption[] = CURRENCIES.map((c) => ({
  value: c.code,
  label: `${c.code} — ${c.name}`,
}))

const DEBOUNCE_MS = 300

export function CurrencyConverterWidget() {
  const [amount, setAmount] = useState('100')
  const [from, setFrom] = useState('USD')
  const [to, setTo] = useState('EUR')
  const [quote, setQuote] = useState<FxQuote | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(false)

  useEffect(() => {
    const n = Number(amount)
    if (!Number.isFinite(n) || n <= 0) {
      setQuote(null)
      setError(false)
      return
    }
    const controller = new AbortController()
    const t = setTimeout(async () => {
      setLoading(true)
      setError(false)
      const result = await convertCurrency(n, from, to, controller.signal)
      if (controller.signal.aborted) return
      if (!result) {
        setError(true)
        setQuote(null)
      } else {
        setQuote(result)
      }
      setLoading(false)
    }, DEBOUNCE_MS)
    return () => {
      clearTimeout(t)
      controller.abort()
    }
  }, [amount, from, to])

  const swap = () => {
    setFrom(to)
    setTo(from)
  }

  const formatted = (value: number, code: string) =>
    new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: code,
      maximumFractionDigits: 2,
    }).format(value)

  return (
    <div>
      <div>
        <label className="mb-2 block text-sm font-semibold text-slate">
          Amount
        </label>
        <input
          type="number"
          inputMode="decimal"
          min="0"
          step="0.01"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="w-full rounded-md border border-border bg-white px-3 py-2 text-sm text-navy placeholder:text-gray-400 focus:border-orange focus:outline-none focus:ring-2 focus:ring-orange/20"
          aria-label="Amount"
        />
      </div>

      <div className="mt-4 grid items-end gap-3 sm:grid-cols-[1fr_auto_1fr]">
        <div>
          <label className="mb-2 block text-sm font-semibold text-slate">
            From
          </label>
          <Select
            value={from}
            onChange={setFrom}
            options={CURRENCY_OPTIONS}
            aria-label="From currency"
          />
        </div>
        <button
          type="button"
          onClick={swap}
          aria-label="Swap currencies"
          className="mx-auto flex h-9 w-9 items-center justify-center rounded-full border border-border text-slate hover:border-orange hover:text-orange sm:mb-1"
        >
          ⇄
        </button>
        <div>
          <label className="mb-2 block text-sm font-semibold text-slate">
            To
          </label>
          <Select
            value={to}
            onChange={setTo}
            options={CURRENCY_OPTIONS}
            aria-label="To currency"
          />
        </div>
      </div>

      <Card variant="ghost" className="mt-6 text-center">
        {loading ? (
          <p className="text-sm text-muted">Looking up rate…</p>
        ) : error ? (
          <p className="text-sm font-medium text-orange-dark">
            Couldn&rsquo;t fetch a rate. Try a different pair or check your
            connection.
          </p>
        ) : quote ? (
          <>
            <p className="text-sm font-medium text-muted">
              {formatted(quote.amount, quote.from)} ={' '}
            </p>
            <p className="mt-1 text-4xl font-extrabold tracking-tight text-navy">
              {formatted(quote.result, quote.to)}
            </p>
            <p className="mt-2 text-sm text-muted">
              1 {quote.from} = {quote.rate.toFixed(4)} {quote.to} · rate of{' '}
              {quote.date}
            </p>
          </>
        ) : (
          <p className="text-sm text-muted">Enter a positive amount.</p>
        )}
      </Card>

      <p className="mt-4 text-xs text-muted">
        Live exchange rates from the European Central Bank via the open
        Frankfurter API. ECB publishes once per business day around 16:00 CET —
        treat figures as reference, not a real-time trading quote.
      </p>
    </div>
  )
}
