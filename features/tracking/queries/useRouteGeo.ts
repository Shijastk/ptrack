import { useMemo } from 'react'
import { useQuery } from '@tanstack/react-query'
import type { ParcelView } from '@/lib/api/types/parcel'
import { locationLabel, sortedEvents } from '@/features/tracking/utils/timeline'

export type StopRole = 'origin' | 'waypoint' | 'current' | 'destination'

export interface RouteStop {
  /** The location string we geocode / display. */
  query: string
  role: StopRole
}

export interface GeoPoint {
  lat: number
  lng: number
  label: string
  /** ISO country code of the resolved place, when known. */
  countryCode?: string
}

export interface ResolvedStop extends RouteStop {
  point: GeoPoint | null
}

const MAX_STOPS = 12

/**
 * Build the ordered, de-duplicated list of places to plot: origin → distinct
 * scan locations (oldest→newest) → destination. The newest scan is flagged as
 * the current position. Duplicate consecutive locations collapse, and the list
 * is capped so a chatty carrier can't fan out into dozens of geocode calls.
 */
function buildStops(parcel: ParcelView | null | undefined): RouteStop[] {
  if (!parcel) return []

  const ordered: RouteStop[] = []
  const seen = new Set<string>()
  const push = (raw: string | null | undefined, role: StopRole) => {
    const query = raw?.trim()
    if (!query || query === '—') return
    const key = query.toLowerCase()
    if (seen.has(key)) return
    seen.add(key)
    ordered.push({ query, role })
  }

  push(locationLabel(parcel.origin), 'origin')

  // Oldest → newest so the polyline reads in travel order.
  const chronological = [...sortedEvents(parcel.events)].reverse()
  const newestLocation = sortedEvents(parcel.events).find((e) => e.location)?.location
  for (const event of chronological) {
    push(event.location, 'waypoint')
  }

  push(locationLabel(parcel.destination), 'destination')

  // Flag the most recent scan location as the current position (unless it's the
  // origin/destination endpoint, whose role we keep).
  if (newestLocation) {
    const key = newestLocation.trim().toLowerCase()
    const stop = ordered.find((s) => s.query.toLowerCase() === key)
    if (stop && stop.role === 'waypoint') stop.role = 'current'
  }

  return ordered.slice(0, MAX_STOPS)
}

// Bump when the geocoding logic changes, to bypass any browser-cached responses
// from the old behaviour (the endpoint sets a long Cache-Control).
const GEO_VERSION = '2'

async function geocode(
  query: string,
  country: string | null,
  signal?: AbortSignal,
): Promise<GeoPoint | null> {
  const params = new URLSearchParams({ q: query, v: GEO_VERSION })
  if (country) params.set('country', country)
  const res = await fetch(`/api/geocode?${params.toString()}`, { signal })
  if (!res.ok) return null
  const data = (await res.json()) as { point: GeoPoint | null }
  return data.point ?? null
}

/**
 * Geocode a parcel's route. Returns the ordered stops with resolved points
 * (null where a location couldn't be pinned, so the caller can skip it). The
 * query key is the list of stop strings, so identical routes share a cache and
 * coordinates are treated as permanently fresh.
 */
export function useRouteGeo(parcel: ParcelView | null | undefined) {
  const stops = useMemo(() => buildStops(parcel), [parcel])
  const keys = stops.map((s) => s.query)

  // Disambiguate bare place names (a city name can exist in many countries) by
  // biasing geocoding toward the shipment's own country.
  const country =
    parcel?.destination?.country ?? parcel?.origin?.country ?? null

  const query = useQuery({
    queryKey: ['routeGeo', keys, country],
    enabled: stops.length >= 2,
    staleTime: Infinity,
    gcTime: Infinity,
    queryFn: async ({ signal }): Promise<ResolvedStop[]> => {
      // Pass 1: geocode every stop, biased by the shipment's country if known.
      const first = await Promise.all(
        stops.map((s) => geocode(s.query, country, signal)),
      )

      // Determine the route's country. When the parcel has no country field
      // (common), infer it from the route itself — the country that the clear
      // majority of stops resolved to. Require a real plurality so one stray
      // match can't define the route.
      const counts = new Map<string, number>()
      let resolvedCount = 0
      for (const p of first) {
        if (!p?.countryCode) continue
        counts.set(p.countryCode, (counts.get(p.countryCode) ?? 0) + 1)
        resolvedCount++
      }
      const top = [...counts.entries()].sort((a, b) => b[1] - a[1])[0]
      const routeCountry =
        top && top[1] >= Math.max(2, Math.ceil(resolvedCount / 2)) ? top[0] : null

      // If we know the route's country, only plot stops we can CONFIRM are in
      // it: keep in-country pins, try to re-pin the rest into that country, and
      // DROP anything we can't confirm rather than guessing a foreign location.
      // (If we can't determine a country at all, fall back to the best-effort
      // pass-1 result.)
      let points = first
      if (routeCountry) {
        points = await Promise.all(
          stops.map(async (s, i) => {
            const p = first[i]
            if (p && p.countryCode === routeCountry) return p
            const fixed = await geocode(s.query, routeCountry, signal)
            return fixed && fixed.countryCode === routeCountry ? fixed : null
          }),
        )
      }

      return stops.map((stop, i) => ({ ...stop, point: points[i] }))
    },
  })

  return {
    stops,
    resolved: query.data ?? [],
    isLoading: query.isLoading && stops.length >= 2,
  }
}
