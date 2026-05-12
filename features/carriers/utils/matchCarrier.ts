import { allCarriers, type Carrier } from '@/features/carriers/data/carriers'

function buildHaystack(c: Carrier): string {
  return [c.name, c.id, c.numericId, c.country, c.region, c.domain]
    .filter(Boolean)
    .join(' ')
    .toLowerCase()
}

// Precomputed once at module load — avoids rebuilding ~9,200 lowercase strings
// on every keystroke. Stays in lockstep with allCarriers (same order).
export const ALL_CARRIER_HAYSTACKS: readonly string[] = allCarriers.map(buildHaystack)

export function tokenizeQuery(query: string): string[] {
  const q = query.trim().toLowerCase()
  if (!q) return []
  return q.split(/\s+/)
}

export function matchHaystack(hay: string, tokens: readonly string[]): boolean {
  for (let i = 0; i < tokens.length; i++) {
    if (!hay.includes(tokens[i])) return false
  }
  return true
}

// Single-shot helper: matches one carrier against a raw query. Prefer
// tokenizeQuery + matchHaystack when filtering many carriers at once so the
// query is only tokenized once.
export function matchCarrier(carrier: Carrier, query: string): boolean {
  const tokens = tokenizeQuery(query)
  if (tokens.length === 0) return true
  return matchHaystack(buildHaystack(carrier), tokens)
}
