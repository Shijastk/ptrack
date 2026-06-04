// Groups the auto-generated CARRIER_FORMATS (features/tools/data/carrierFormats.ts)
// by carrierId so a carrier's tracking-number formats can be looked up for its
// /carriers/[id]/tracking-number-format page. Server-only — pulls the format
// table (which carries compiled RegExps), so don't import from client components.

import { CARRIER_FORMATS } from './carrierFormats'

export interface CarrierFormatEntry {
  /** Human label for the specific format variant, e.g. "FedEx Ground". */
  label: string
  /** A representative sample number for the variant. */
  example: string
  /** Optional plain-language hint shipped with the source pattern. */
  note?: string
  /** Documented check-digit scheme name, when one is proven for the variant. */
  checksum?: string
  /** True for community-reported formats not yet check-digit verified. */
  unverified?: boolean
  /** Digit/char length range across the example (for "how many digits" copy). */
  length: number
}

function buildLookup(): Map<string, CarrierFormatEntry[]> {
  const map = new Map<string, CarrierFormatEntry[]>()
  for (const f of CARRIER_FORMATS) {
    if (!f.carrierId) continue
    const list = map.get(f.carrierId) ?? []
    list.push({
      label: f.label,
      example: f.example,
      note: f.note,
      checksum: f.checksum?.name,
      unverified: f.unverified,
      // Length of the normalized (spaceless) example — what shoppers count.
      length: f.example.replace(/[\s-]/g, '').length,
    })
    map.set(f.carrierId, list)
  }
  return map
}

export const CARRIER_FORMAT_LOOKUP: ReadonlyMap<string, readonly CarrierFormatEntry[]> =
  buildLookup()

/** Carrier slugs that have at least one documented tracking-number format. */
export const CARRIER_FORMAT_SLUGS: ReadonlySet<string> = new Set(
  CARRIER_FORMAT_LOOKUP.keys(),
)

export function getCarrierFormats(carrierId: string): readonly CarrierFormatEntry[] {
  return CARRIER_FORMAT_LOOKUP.get(carrierId) ?? []
}

export function hasCarrierFormat(carrierId: string): boolean {
  return CARRIER_FORMAT_LOOKUP.has(carrierId)
}
