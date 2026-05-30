/**
 * Maps the UI carrier slug to the 17track numeric carrierCode the backend
 * expects, and resolves a display name from a carrier code.
 *
 * This runs in client components (the tracking flow + timeline), so it reads a
 * trimmed, build-generated lookup (carrierLookup.generated.json — ~160 KB of
 * { code, slug, name }) instead of the 2 MB carrierSource directory. The lookup
 * is produced by scripts/build-carrier-lookup.mjs with the SAME slug logic as
 * carrierSource, so slugs match the carrier pages. Regenerate with
 * `npm run build:carrier-lookup`.
 *
 * When a slug is unknown the function returns undefined and the backend
 * auto-detects on its side.
 */
import lookup from '@/features/carriers/data/carrierLookup.generated.json'

interface LookupRow {
  /** 17track numeric carrier code. */
  c: string
  /** UI slug (matches the /carriers/<slug> pages). */
  s: string
  /** Display name. */
  n: string
}

const ROWS = lookup as LookupRow[]
const CODE_BY_SLUG = new Map(ROWS.map((r) => [r.s, r.c]))
const NAME_BY_CODE = new Map(ROWS.map((r) => [r.c, r.n]))

export const carrierSlugToCode = (
  slug: string | null | undefined,
): number | undefined => {
  if (!slug) return undefined
  const numericId = CODE_BY_SLUG.get(slug)
  if (!numericId) return undefined
  const code = Number(numericId)
  return Number.isFinite(code) ? code : undefined
}

export const carrierNameByCode = (
  code: number | null | undefined,
): string | undefined => {
  if (code == null) return undefined
  return NAME_BY_CODE.get(String(code))
}

// Returns the API-provided name when present, otherwise looks up the
// directory by carrier code. Returns undefined when neither resolves.
export const resolveCarrierName = (
  carrierName: string | null | undefined,
  carrierCode: number | null | undefined,
): string | undefined => {
  if (carrierName && carrierName.trim()) return carrierName
  return carrierNameByCode(carrierCode)
}
