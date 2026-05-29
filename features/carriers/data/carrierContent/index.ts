import { CARRIER_CONTENT_SLUGS } from './manifest'
import type { CarrierContent } from './types'

export type {
  CarrierContent,
  CarrierContentService,
  CarrierContentFAQ,
  CarrierContentFacts,
} from './types'
export { CARRIER_CONTENT_SLUGS } from './manifest'

/** Whether a carrier has reviewed, indexable unique content. */
export function hasCarrierContent(slug: string): boolean {
  return CARRIER_CONTENT_SLUGS.has(slug)
}

/**
 * Load a carrier's unique content, or null if it has none.
 * Uses a bundler-traced dynamic import (deploy-safe on Vercel) so a single
 * carrier page only loads its own JSON, not the whole content set.
 */
export async function getCarrierContent(
  slug: string,
): Promise<CarrierContent | null> {
  if (!CARRIER_CONTENT_SLUGS.has(slug)) return null
  try {
    const mod = await import(`./generated/${slug}.json`)
    return (mod.default ?? mod) as CarrierContent
  } catch {
    return null
  }
}
