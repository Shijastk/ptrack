'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { Select, type SelectOption } from '@/components/ui/Select'
import { Card } from '@/components/ui/Card'
import { SearchIcon, CopyIcon, CheckIcon } from '@/components/ui/Icons'
import { searchHsCodes, HS_CATEGORIES } from '@/features/tools/logic/hsCodes'

const CATEGORY_OPTIONS: SelectOption[] = [
  { value: '', label: 'All categories' },
  ...HS_CATEGORIES.map((c) => ({ value: c, label: c })),
]

const MAX_RESULTS = 12

export function HsCodeLookupWidget() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('')
  const [copied, setCopied] = useState<string | null>(null)

  const results = useMemo(
    () => searchHsCodes(query, category || undefined),
    [query, category],
  )

  const copy = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(code)
      setTimeout(() => setCopied((c) => (c === code ? null : c)), 1500)
    } catch {
      /* clipboard blocked — ignore */
    }
  }

  return (
    <div>
      <div className="grid gap-3 sm:grid-cols-[1fr_220px]">
        <div className="relative">
          <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search a product or code — e.g. “sneakers” or 6109"
            aria-label="Search product or HS code"
            className="w-full rounded-md border border-border bg-white py-2 pl-9 pr-3 text-sm text-navy placeholder:text-gray-400 focus:border-orange focus:outline-none focus:ring-2 focus:ring-orange/20"
          />
        </div>
        <Select
          value={category}
          onChange={setCategory}
          options={CATEGORY_OPTIONS}
          aria-label="Filter by category"
        />
      </div>

      <p className="mt-3 text-xs text-muted">
        {results.length === 0
          ? 'No matches — try a broader term like “shoes”, “phone” or “coffee”.'
          : `${results.length} match${results.length === 1 ? '' : 'es'}${
              results.length > MAX_RESULTS ? ` — showing the top ${MAX_RESULTS}` : ''
            }`}
      </p>

      <ul className="mt-3 flex flex-col gap-2">
        {results.slice(0, MAX_RESULTS).map((c) => (
          <li key={c.code + c.product}>
            <Card variant="ghost" className="flex items-center gap-4 py-3">
              <div className="flex flex-col items-start">
                <button
                  type="button"
                  onClick={() => copy(c.code)}
                  aria-label={`Copy HS code ${c.code}`}
                  className="flex items-center gap-1.5 rounded-md bg-navy px-2.5 py-1 font-mono text-[15px] font-bold tracking-tight text-white hover:bg-navy/90"
                >
                  {c.code}
                  {copied === c.code ? (
                    <CheckIcon className="h-3.5 w-3.5 text-green" />
                  ) : (
                    <CopyIcon className="h-3.5 w-3.5 text-white/70" />
                  )}
                </button>
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-semibold text-navy">{c.product}</span>
                  <span className="rounded-full bg-orange-light px-2 py-0.5 text-[10.5px] font-semibold text-orange">
                    {c.category}
                  </span>
                </div>
                <p className="mt-0.5 truncate text-[13px] text-slate" title={c.description}>
                  {c.description}
                </p>
              </div>
            </Card>
          </li>
        ))}
      </ul>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-lg bg-orange-light/60 px-4 py-3">
        <p className="text-[13px] text-slate">
          Got your code? Estimate the duty &amp; tax you&rsquo;ll pay on it.
        </p>
        <Link
          href="/tools/customs-duty-calculator"
          className="shrink-0 text-[13px] font-semibold text-orange hover:underline"
        >
          Customs Duty Calculator →
        </Link>
      </div>

      <p className="mt-4 text-xs text-muted">
        The first 6 digits shown are harmonized worldwide. Destination countries
        add 2–4 more digits for the exact duty rate — confirm the full code with
        the importing country&rsquo;s customs tariff before shipping.
      </p>
    </div>
  )
}
