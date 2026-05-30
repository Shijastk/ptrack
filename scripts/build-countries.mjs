// Generates features/tools/data/countries.generated.json — the country list that
// powers the Transit Time Estimator and its per-lane SEO pages.
//
//   node scripts/build-countries.mjs
//
// Source of truth is the REST Countries API (https://restcountries.com), so the
// names and centroid coordinates are not hand-maintained. We fetch once and
// commit the result as JSON, so builds/deploys never depend on the API being up
// and the lane pages stay fully static. Re-run this script to refresh the list.
//
// We keep only sovereign (independent) countries that expose a usable latitude/
// longitude centroid — the haversine transit estimate needs real coordinates,
// and sub-national territories without a distinct shipping identity only add
// near-duplicate lane pages.

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const OUT = path.join(ROOT, 'features', 'tools', 'data', 'countries.generated.json')

const ENDPOINT =
  'https://restcountries.com/v3.1/all?fields=name,cca2,latlng,region,independent'

async function main() {
  const res = await fetch(ENDPOINT)
  if (!res.ok) {
    throw new Error(`REST Countries request failed: ${res.status} ${res.statusText}`)
  }
  const raw = await res.json()

  const countries = raw
    .filter(
      (c) =>
        c.independent === true &&
        typeof c.cca2 === 'string' &&
        c.cca2.length === 2 &&
        Array.isArray(c.latlng) &&
        c.latlng.length === 2 &&
        Number.isFinite(c.latlng[0]) &&
        Number.isFinite(c.latlng[1]) &&
        c?.name?.common,
    )
    .map((c) => ({
      code: c.cca2.toUpperCase(),
      name: c.name.common,
      region: c.region ?? 'Other',
      lat: c.latlng[0],
      lng: c.latlng[1],
    }))
    // Stable, human-friendly order for the dropdown.
    .sort((a, b) => a.name.localeCompare(b.name))

  if (countries.length < 150) {
    throw new Error(
      `Only ${countries.length} countries resolved — refusing to overwrite (expected ~195).`,
    )
  }

  fs.writeFileSync(OUT, JSON.stringify(countries, null, 2) + '\n')
  console.log(`Wrote ${countries.length} countries -> ${path.relative(ROOT, OUT)}`)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
