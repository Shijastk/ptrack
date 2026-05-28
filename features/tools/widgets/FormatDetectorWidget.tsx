'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Input } from '@/components/ui/Input'
import { Card } from '@/components/ui/Card'
import {
  ArrowRightIcon,
  SearchOffIcon,
} from '@/components/ui/Icons'
import {
  detectCarrierFormats,
  normalizeTracking,
} from '@/features/tools/logic/detectCarrierFormat'

/** Initials fallback when a carrier has no logo (mirrors carrierSource.getInitials). */
function getInitials(name: string): string {
  const clean = name.replace(/\(.*?\)/g, '').trim()
  if (clean.length <= 4 && !clean.includes(' ')) return clean
  const words = clean.split(/\s+/)
  if (words.length === 1) return clean.slice(0, 2).toUpperCase()
  return (words[0][0] + words[1][0]).toUpperCase()
}

export function FormatDetectorWidget() {
  const [value, setValue] = useState('')

  const trimmed = value.trim()
  const matches = useMemo(() => detectCarrierFormats(trimmed), [trimmed])
  const normalized = normalizeTracking(trimmed)

  return (
    <div>
      <label
        htmlFor="format-detector-input"
        className="mb-2 block text-sm font-semibold text-slate"
      >
        Tracking number
      </label>
      <Input
        id="format-detector-input"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="e.g. 1Z999AA10123456784"
        autoComplete="off"
        spellCheck={false}
        aria-describedby="format-detector-hint"
      />
      <p id="format-detector-hint" className="mt-2 text-xs text-muted">
        Spaces and dashes are ignored. We never store what you paste.
      </p>

      <div className="mt-6">
        {!trimmed && (
          <p className="text-sm text-muted">
            Paste a tracking number above to detect its carrier.
          </p>
        )}

        {trimmed && matches.length === 0 && (
          <Card variant="ghost" className="flex flex-col gap-3">
            <div className="flex items-start gap-3">
              <SearchOffIcon className="mt-0.5 h-5 w-5 shrink-0 text-muted" />
              <div>
                <p className="text-sm font-semibold text-navy">
                  Couldn’t identify the carrier from this number
                </p>
                <p className="mt-1 text-sm text-muted">
                  “{normalized}” doesn’t match a distinctive carrier format. Many
                  carriers issue plain numeric tracking numbers that look alike, so a
                  number can be perfectly valid yet impossible to pin to one carrier by
                  its shape alone. Check for typos, or track it directly if you know who’s
                  delivering it.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-3 pl-8">
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 rounded-[8px] bg-orange px-4 py-2 text-sm font-semibold text-white hover:bg-orange-dark"
              >
                Track it anyway
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
              <Link
                href="/carriers"
                className="inline-flex items-center gap-1.5 rounded-[8px] border border-border bg-white px-4 py-2 text-sm font-semibold text-slate hover:bg-gray-100"
              >
                Browse all carriers
              </Link>
            </div>
          </Card>
        )}

        {matches.length > 0 && (
          <>
            <p className="mb-3 text-sm font-semibold text-slate">
              {matches.length === 1
                ? 'Likely carrier'
                : `${matches.length} possible carriers`}
            </p>
            <ul className="flex flex-col gap-3">
              {matches.map((m, i) => {
                const inner = (
                  <Card
                    variant="default"
                    hoverable={Boolean(m.carrierId)}
                    className="flex items-center gap-4"
                  >
                    {m.logoUrl ? (
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-[10px] border border-border bg-white p-1">
                        <Image
                          src={m.logoUrl}
                          alt={`${m.label} logo`}
                          width={120}
                          height={120}
                          className="h-full w-full object-contain"
                          unoptimized
                        />
                      </div>
                    ) : (
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px] bg-orange-light text-[13px] font-extrabold text-orange">
                        {getInitials(m.label)}
                      </span>
                    )}
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold text-navy">{m.label}</p>
                      {m.originCountry && (
                        <p className="text-sm text-slate">
                          Origin: {m.originCountry}
                        </p>
                      )}
                      {m.note && (
                        <p className="mt-0.5 text-xs text-muted">{m.note}</p>
                      )}
                    </div>
                    {m.carrierId && (
                      <ArrowRightIcon className="h-4 w-4 shrink-0 text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-orange" />
                    )}
                  </Card>
                )
                return (
                  <li key={`${m.label}-${i}`}>
                    {m.carrierId ? (
                      <Link
                        href={`/carriers/${m.carrierId}`}
                        className="block"
                        aria-label={`Track with ${m.label}`}
                      >
                        {inner}
                      </Link>
                    ) : (
                      inner
                    )}
                  </li>
                )
              })}
            </ul>
            <p className="mt-4 text-xs text-muted">
              Some formats are shared by several carriers, so more than one match can
              appear. Pick the one that matches where your parcel shipped from.
            </p>
          </>
        )}
      </div>
    </div>
  )
}
