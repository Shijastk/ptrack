/**
 * Maps the UI carrier slug to the 17track numeric carrierCode the backend
 * expects. The mapping is derived from the merged carrier directory
 * (carriers.json + curated overlay), so there is no hand-maintained table —
 * any carrier present in the directory with a numericId is supported.
 * When a slug is unknown the function returns undefined and the backend
 * auto-detects on its side.
 */
import {
  CARRIER_BY_SLUG,
  CARRIER_DIRECTORY,
  type DirectoryCarrier,
} from '@/features/carriers/data/carrierSource'

export const carrierSlugToCode = (slug: string | null | undefined): number | undefined => {
  if (!slug) return undefined
  const numericId = CARRIER_BY_SLUG.get(slug)?.numericId
  if (!numericId) return undefined
  const code = Number(numericId)
  return Number.isFinite(code) ? code : undefined
}

export const isCarrierSlugMapped = (slug: string): boolean =>
  carrierSlugToCode(slug) !== undefined

const CARRIER_BY_NUMERIC_ID = new Map<string, DirectoryCarrier>(
  CARRIER_DIRECTORY.flatMap((c) =>
    c.numericId ? [[c.numericId, c]] as const : [],
  ),
)

export const carrierByCode = (
  code: number | null | undefined,
): DirectoryCarrier | undefined => {
  if (code == null) return undefined
  return CARRIER_BY_NUMERIC_ID.get(String(code))
}

// Returns the API-provided name when present, otherwise looks up the
// directory by carrier code. Returns undefined when neither resolves.
export const resolveCarrierName = (
  carrierName: string | null | undefined,
  carrierCode: number | null | undefined,
): string | undefined => {
  if (carrierName && carrierName.trim()) return carrierName
  return carrierByCode(carrierCode)?.name
}
