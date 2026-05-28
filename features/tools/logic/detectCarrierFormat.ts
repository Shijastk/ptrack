import {
  CARRIER_FORMATS,
  S10_COURIERS,
} from '@/features/tools/data/carrierFormats'
import { runChecksum, validateS10 } from './checksum.mjs'

export interface FormatMatch {
  carrierId: string | null
  label: string
  example: string
  note?: string
  /** Origin country resolved from a UPU S10 suffix, when applicable. */
  originCountry?: string
  /** Carrier logo (17track CDN), matching the /carriers pages. */
  logoUrl?: string
  /** True for community-reported formats not yet check-digit verified. */
  unverified?: boolean
}

/** Strip spaces, dashes and dots, then uppercase. */
export function normalizeTracking(raw: string): string {
  return raw.replace(/[\s\-.]/g, '').toUpperCase()
}

// UPU S10: 2 service letters, 8 serial digits, 1 check digit, 2-letter country code.
const S10_RE = /^[A-Z]{2}\d{8}\d[A-Z]{2}$/

function s10Match(value: string): FormatMatch | null {
  if (!S10_RE.test(value)) return null
  const code = value.slice(-2)
  const entry = S10_COURIERS[code]
  const ok = validateS10(value)

  if (!entry) {
    // Valid S10 shape but the suffix isn't a recognised UPU member code.
    return {
      carrierId: null,
      label: 'International post (UPU S10)',
      example: 'RB123456785GB',
      note: 'Universal postal format: 2 letters, 9 digits, then a 2-letter country code.',
    }
  }

  return {
    carrierId: entry.carrierId,
    label: entry.courier,
    example: `RB123456785${code}`,
    originCountry: entry.country,
    logoUrl: entry.logoUrl,
    note:
      `UPU S10 international format — origin ${entry.country}.` +
      (ok ? ' Check digit is valid.' : ' Note: the check digit doesn’t validate (possible typo).'),
  }
}

/**
 * Returns every carrier format the (normalized) number matches. A format that
 * carries a proven check digit is only reported when that check digit validates,
 * so an arbitrary number of the right length isn't mislabelled as a real carrier.
 */
export function detectCarrierFormats(raw: string): FormatMatch[] {
  const value = normalizeTracking(raw)
  if (!value) return []

  const matches: FormatMatch[] = []
  for (const f of CARRIER_FORMATS) {
    const m = value.match(f.pattern)
    if (!m) continue
    if (f.checksum && !runChecksum(f.checksum, value, m.groups ?? {})) continue
    matches.push({
      carrierId: f.carrierId,
      label: f.label,
      example: f.example,
      note: f.note,
      logoUrl: f.logoUrl,
      unverified: f.unverified,
    })
  }

  const s10 = s10Match(value)
  if (s10) matches.push(s10)

  return matches
}

/** True when the number matches at least one known carrier format. */
export function isValidFormat(raw: string): boolean {
  return detectCarrierFormats(raw).length > 0
}
