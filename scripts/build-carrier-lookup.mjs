// Generates carrierLookup.generated.json — a trimmed { code, slug, name } table
// used by the *client* tracking UI to map carrier slugs <-> 17track codes and
// resolve display names, WITHOUT importing the 2 MB carriers.json into the
// browser bundle.
//
// The slug logic here MUST stay identical to features/carriers/data/carrierSource.ts
// (slugify + uniqueSlug + id-dedup, in carriers.json row order) so the slugs the
// client sees match the slugs the carrier pages are built with. There is a parity
// guard for this in carrierSource via the same row order; keep them in sync.
//
// Run via `npm run build:carrier-lookup` (also part of `npm run build:data`).
// The output is committed so production builds stay offline-safe.

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const SRC = path.join(ROOT, 'carriers.json')
const OUT = path.join(ROOT, 'features/carriers/data/carrierLookup.generated.json')

// --- slug logic mirrored from carrierSource.ts -----------------------------
function slugify(name) {
  return name
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

function makeUniqueSlug(usedSlugs) {
  return (base, numericId) => {
    const root = base || `carrier-${numericId}`
    if (!usedSlugs.has(root)) return root
    const withId = `${root}-${numericId}`
    if (!usedSlugs.has(withId)) return withId
    let n = 2
    while (usedSlugs.has(`${withId}-${n}`)) n++
    return `${withId}-${n}`
  }
}
// ---------------------------------------------------------------------------

function main() {
  const parsed = JSON.parse(fs.readFileSync(SRC, 'utf8'))
  const rows = parsed.data ?? []

  // Dedup by id, first occurrence wins — same as carrierSource RAW_ROWS.
  const seen = new Set()
  const unique = []
  for (const row of rows) {
    if (seen.has(row.id)) continue
    seen.add(row.id)
    unique.push(row)
  }

  const usedSlugs = new Set()
  const uniqueSlug = makeUniqueSlug(usedSlugs)
  const out = []
  for (const row of unique) {
    const slug = uniqueSlug(slugify(row.name), row.id)
    usedSlugs.add(slug)
    // Keys kept short to minimise the client payload: c=code, s=slug, n=name.
    out.push({ c: row.id, s: slug, n: row.name })
  }

  fs.writeFileSync(OUT, JSON.stringify(out) + '\n')
  console.log(`Wrote ${out.length} carrier lookup rows to ${path.relative(ROOT, OUT)}`)
}

main()
