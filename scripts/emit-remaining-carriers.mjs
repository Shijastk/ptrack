// Extract curated carriers not yet generated, as a JSON args array for the
// generate-carrier-content workflow. Reads CURATED_OVERLAY from carrierSource.ts
// (valid JS object literals) and excludes slugs already present in generated/.
import { readFileSync, readdirSync, existsSync, writeFileSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const ROOT = join(__dirname, '..')
const SRC = join(ROOT, 'features/carriers/data/carrierSource.ts')
const GEN_DIR = join(ROOT, 'features/carriers/data/carrierContent/generated')

const src = readFileSync(SRC, 'utf8')
const marker = 'export const CURATED_OVERLAY: DirectoryCarrier[] ='
const startIdx = src.indexOf(marker)
const eqIdx = src.indexOf('=', startIdx + marker.length - 1)
const arrStart = src.indexOf('[', eqIdx)
// find matching closing bracket
let depth = 0, end = -1
for (let i = arrStart; i < src.length; i++) {
  if (src[i] === '[') depth++
  else if (src[i] === ']') { depth--; if (depth === 0) { end = i; break } }
}
const arrText = src.slice(arrStart, end + 1)
// eval as plain JS (object literals reference no variables)
const overlay = eval(arrText) // eslint-disable-line no-eval

const have = existsSync(GEN_DIR)
  ? new Set(readdirSync(GEN_DIR).filter((f) => f.endsWith('.json')).map((f) => f.replace(/\.json$/, '')))
  : new Set()

const notes = {
  dtdc: "DTDC is NOT majority-owned by DPD/GeoPost. GeoPost (La Poste/DPDgroup) holds only a significant MINORITY stake (~40%); founder Subhasish Chakraborty retains majority control. Describe GeoPost as 'a major shareholder', not as the owner.",
}

const remaining = overlay
  .filter((c) => !have.has(c.id))
  .map((c) => {
    const out = {
      id: c.id,
      name: c.name,
      country: c.country,
      region: c.region,
      category: c.category,
      domain: c.domain,
    }
    if (notes[c.id]) out.note = notes[c.id]
    return out
  })

const outFile = join(__dirname, 'remaining-carriers.json')
writeFileSync(outFile, JSON.stringify({ carriers: remaining }), 'utf8')
console.log(`Total overlay: ${overlay.length}; already have: ${have.size}; remaining: ${remaining.length}`)
console.log(`Wrote ${outFile}`)
console.log('Slugs:', remaining.map((c) => c.id).join(', '))
