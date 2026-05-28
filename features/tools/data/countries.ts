// A curated list of common shipping origins/destinations for the transit-time
// estimator. `region` is kept for display only; the transit estimate now uses
// the country centroid (lat/lng) and a per-tier speed assumption.

export type ShippingRegion =
  | 'North America'
  | 'Europe'
  | 'Asia'
  | 'Oceania'
  | 'South America'
  | 'Middle East & Africa'

export interface ShippingCountry {
  code: string
  name: string
  region: ShippingRegion
  /** Approximate geographic centroid — used for haversine distance. */
  lat: number
  lng: number
}

export const COUNTRIES: ShippingCountry[] = [
  { code: 'US', name: 'United States',    region: 'North America',        lat:  39.8283, lng:  -98.5795 },
  { code: 'CA', name: 'Canada',           region: 'North America',        lat:  56.1304, lng: -106.3468 },
  { code: 'MX', name: 'Mexico',           region: 'North America',        lat:  23.6345, lng: -102.5528 },
  { code: 'GB', name: 'United Kingdom',   region: 'Europe',               lat:  54.5260, lng:   -3.4360 },
  { code: 'DE', name: 'Germany',          region: 'Europe',               lat:  51.1657, lng:   10.4515 },
  { code: 'FR', name: 'France',           region: 'Europe',               lat:  46.6034, lng:    1.8883 },
  { code: 'IT', name: 'Italy',            region: 'Europe',               lat:  41.8719, lng:   12.5674 },
  { code: 'ES', name: 'Spain',            region: 'Europe',               lat:  40.4637, lng:   -3.7492 },
  { code: 'NL', name: 'Netherlands',      region: 'Europe',               lat:  52.1326, lng:    5.2913 },
  { code: 'SE', name: 'Sweden',           region: 'Europe',               lat:  60.1282, lng:   18.6435 },
  { code: 'PL', name: 'Poland',           region: 'Europe',               lat:  51.9194, lng:   19.1451 },
  { code: 'CN', name: 'China',            region: 'Asia',                 lat:  35.8617, lng:  104.1954 },
  { code: 'JP', name: 'Japan',            region: 'Asia',                 lat:  36.2048, lng:  138.2529 },
  { code: 'KR', name: 'South Korea',      region: 'Asia',                 lat:  35.9078, lng:  127.7669 },
  { code: 'IN', name: 'India',            region: 'Asia',                 lat:  20.5937, lng:   78.9629 },
  { code: 'SG', name: 'Singapore',        region: 'Asia',                 lat:   1.3521, lng:  103.8198 },
  { code: 'HK', name: 'Hong Kong',        region: 'Asia',                 lat:  22.3193, lng:  114.1694 },
  { code: 'TH', name: 'Thailand',         region: 'Asia',                 lat:  15.8700, lng:  100.9925 },
  { code: 'MY', name: 'Malaysia',         region: 'Asia',                 lat:   4.2105, lng:  101.9758 },
  { code: 'ID', name: 'Indonesia',        region: 'Asia',                 lat:  -0.7893, lng:  113.9213 },
  { code: 'AU', name: 'Australia',        region: 'Oceania',              lat: -25.2744, lng:  133.7751 },
  { code: 'NZ', name: 'New Zealand',      region: 'Oceania',              lat: -40.9006, lng:  174.8860 },
  { code: 'BR', name: 'Brazil',           region: 'South America',        lat: -14.2350, lng:  -51.9253 },
  { code: 'AR', name: 'Argentina',        region: 'South America',        lat: -38.4161, lng:  -63.6167 },
  { code: 'AE', name: 'UAE',              region: 'Middle East & Africa', lat:  23.4241, lng:   53.8478 },
  { code: 'SA', name: 'Saudi Arabia',     region: 'Middle East & Africa', lat:  23.8859, lng:   45.0792 },
  { code: 'ZA', name: 'South Africa',     region: 'Middle East & Africa', lat: -30.5595, lng:   22.9375 },
  { code: 'EG', name: 'Egypt',            region: 'Middle East & Africa', lat:  26.8206, lng:   30.8025 },
]

export const COUNTRY_BY_CODE = new Map(COUNTRIES.map((c) => [c.code, c]))
