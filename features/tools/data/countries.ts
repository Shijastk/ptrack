// Country list for the transit-time estimator and its per-lane SEO pages.
//
// The data is NOT hand-maintained: it is generated from the REST Countries API by
// `scripts/build-countries.mjs` into `countries.generated.json` (committed so
// builds stay offline-safe and the pages stay static). Run `npm run build:countries`
// to refresh it. `region` is display-only; the transit estimate uses the country
// centroid (lat/lng) and a per-tier speed assumption.

import countriesData from './countries.generated.json'

export interface ShippingCountry {
  code: string
  name: string
  /** Geographic region label (display only). */
  region: string
  /** Approximate geographic centroid — used for haversine distance. */
  lat: number
  lng: number
}

export const COUNTRIES: ShippingCountry[] = countriesData as ShippingCountry[]

export const COUNTRY_BY_CODE = new Map(COUNTRIES.map((c) => [c.code, c]))
