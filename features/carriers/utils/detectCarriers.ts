import { allCarriers, type Carrier } from '@/features/carriers/data/carriers'
import { detectCarrierFormats } from '@/features/tools/logic/detectCarrierFormat'

// Precomputed once at module load — same directory matchCarrier searches over,
// keyed by slug so a detected carrierId resolves to a real directory Carrier.
const CARRIER_BY_ID: ReadonlyMap<string, Carrier> = new Map(
  allCarriers.map((c) => [c.id, c]),
)

/**
 * Maps a raw tracking number to the directory carriers whose format it matches.
 * Wraps detectCarrierFormats (check-digit-verified) and resolves each carrierId
 * to a real Carrier, dropping postal-only matches that have no directory entry.
 * Result is deduped and order-preserved (most specific format first).
 */
export function detectCarriersFromTracking(raw: string): Carrier[] {
  if (!raw.trim()) return []
  const seen = new Set<string>()
  const result: Carrier[] = []
  for (const match of detectCarrierFormats(raw)) {
    if (!match.carrierId || seen.has(match.carrierId)) continue
    const carrier = CARRIER_BY_ID.get(match.carrierId)
    if (!carrier) continue
    seen.add(match.carrierId)
    result.push(carrier)
  }
  return result
}
