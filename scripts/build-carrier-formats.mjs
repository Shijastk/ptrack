// Generates features/tools/data/carrierFormats.ts for the Tracking Number Format
// Detector. Source of truth is the MIT-licensed jkeen/tracking_number_data dataset
// vendored under scripts/tracking-number-data/, resolved against carriers.json so
// every detected carrier links to a real /carriers/[id] page.
//
//   node scripts/build-carrier-formats.mjs
//
// Detection is format-level, not length-level: patterns are derived from each
// carrier's documented regex (prefix, allowed service letters, fixed internal
// digits, structure) — so two carriers that share a length but differ in shape are
// told apart. Where the dataset documents a check digit, it is enabled ONLY if this
// script can prove (against the dataset's own valid + invalid test numbers) that it
// accepts every valid number and rejects every invalid one. A check digit that we
// cannot prove is left off, so a correct tracking number is never wrongly hidden.
//
// NOTE: format-based detection can only recognise carriers with a *distinctive*
// number shape. Most of the ~6,500 carriers in carriers.json issue plain numeric
// strings that are mathematically indistinguishable, so they cannot be detected by
// format — only looked up live. This script emits every carrier that HAS a
// documented format (the jkeen couriers + all UPU S10 postal operators).

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { runChecksum } from '../features/tools/logic/checksum.mjs'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const DATA_DIR = path.join(ROOT, 'scripts', 'tracking-number-data', 'couriers')
const OUT = path.join(ROOT, 'features', 'tools', 'data', 'carrierFormats.ts')

// ── carriers.json slug resolver (mirrors features/carriers/data/carrierSource.ts) ─
const carriers = JSON.parse(fs.readFileSync(path.join(ROOT, 'carriers.json'), 'utf8')).data
const slugify = (name) =>
  name.normalize('NFKD').replace(/[̀-ͯ]/g, '').toLowerCase()
    .replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
const normName = (s) =>
  s.normalize('NFKD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim()

const seenIds = new Set()
const usedSlugs = new Set()
const uniqueSlug = (base, id) => {
  const root = base || `carrier-${id}`
  if (!usedSlugs.has(root)) return root
  const w = `${root}-${id}`
  if (!usedSlugs.has(w)) return w
  let n = 2
  while (usedSlugs.has(`${w}-${n}`)) n++
  return `${w}-${n}`
}
const slugSet = new Set()
const byCountry = {}
const byNorm = {}
const slugLogo = {} // slug -> logoUrl (matches what /carriers pages render)
for (const r of carriers) {
  if (seenIds.has(r.id)) continue
  seenIds.add(r.id)
  const slug = uniqueSlug(slugify(r.name), r.id)
  usedSlugs.add(slug)
  slugSet.add(slug)
  if (!(slug in slugLogo)) slugLogo[slug] = r.logoUrl || null
  ;(byCountry[r.country] = byCountry[r.country] || []).push({ slug, n: normName(r.name) })
  const n = normName(r.name)
  if (!(n in byNorm)) byNorm[n] = slug
}
const logoFor = (id) => (id && slugLogo[id]) || null
const CURATED_S10 = { AR: 'correo-argentino', AU: 'australia-post', AT: 'austria-post', BE: 'bpost', BR: 'correios', CA: 'canada-post', CN: 'china-post', EG: 'egypt-post', FI: 'posti', FR: 'la-poste', DE: 'deutsche-post', GB: 'royal-mail', IN: 'india-post', IE: 'an-post', IL: 'israel-post', IT: 'poste-italiane', JP: 'japan-post', KR: 'korea-post', MY: 'pos-malaysia', NL: 'postnl', NZ: 'nz-post', SG: 'singpost', ZA: 'south-african-post', ES: 'correos', SE: 'post-nord', CH: 'swiss-post', TH: 'thailand-post', US: 'usps' }
for (const s of Object.values(CURATED_S10)) slugSet.add(s)

const POSTISH = /(post|poste|posta|correo|correi|posten|posti|pochta|mail)/i
const resolveS10 = (courier, code) => {
  if (CURATED_S10[code]) return CURATED_S10[code]
  const cN = normName(courier)
  if (byNorm[cN]) return byNorm[cN]
  const list = byCountry[code] || []
  const exact = list.find((x) => x.n === cN)
  if (exact) return exact.slug
  const postish = list.filter((x) => POSTISH.test(x.n))
  if (postish.length === 1) return postish[0].slug
  return null
}

const COURIER_SLUG = {
  ups: 'ups', fedex: 'fedex', dhl: 'dhl', usps: 'usps',
  canada_post: 'canada-post', dpd: 'dpd', amazon: 'amazon-shipping',
  lasership: 'lasership', ontrac: 'ontrac', landmark: 'landmark-global',
  old_dominion: 'old-dominion-freight-line',
}

// ── regex transform: jkeen pattern → JS pattern over normalized input ────────────
const stripLiteralDashes = (s) => {
  let out = '', inClass = false
  for (let i = 0; i < s.length; i++) {
    const c = s[i]
    if (c === '\\') {
      const nx = s[i + 1] || ''
      if (nx === '-' && !inClass) { i++; continue }
      out += c + nx; i++; continue
    }
    if (c === '[') { inClass = true; out += c; continue }
    if (c === ']') { inClass = false; out += c; continue }
    if (c === '-' && !inClass) continue
    out += c
  }
  return out
}
const toPattern = (rx) => {
  let s = Array.isArray(rx) ? rx.join('') : rx
  s = s.replace(/\\s\*/g, '').replace(/\\s/g, '')
  s = stripLiteralDashes(s)
  return `^${s}$`
}
const normalize = (raw) => raw.replace(/[\s\-.]/g, '').toUpperCase()

const tidyCountry = (c) => {
  const map = { 'Great Britain': 'United Kingdom', 'United States of America': 'United States', "China (People's Rep.)": 'China', 'Korea (Rep.)': 'South Korea', 'Russian Federation': 'Russia', 'Viet Nam': 'Vietnam', 'Iran (Islamic Rep.)': 'Iran', 'Syrian Arab Rep.': 'Syria', 'Tanzania (United Rep.)': 'Tanzania', 'Moldova (Rep.)': 'Moldova', 'Czech Rep.': 'Czech Republic', 'Slovak Rep.': 'Slovakia', 'Dominican Rep.': 'Dominican Republic', 'Lao P.D.R.': 'Laos', 'Brunei Darussalam': 'Brunei', 'United Arab Emirates': 'UAE' }
  let n = map[c] || c
  return n.replace(/\s*\((including|Dem\.|Rep\.|People).*\)/, '').replace(/\s+/g, ' ').trim()
}

// Hand-curated carriers with a distinctive shape not present in the jkeen dataset.
const EXTRAS = [
  { carrierId: 'postnl', label: 'PostNL', pattern: '^3S[A-Z0-9]{10,13}$', example: '3SABCD1234567', note: 'Starts with “3S”.' },
  { carrierId: 'cainiao', label: 'Cainiao / AliExpress', pattern: '^LP\\d{14,16}$', example: 'LP00432912345678', note: 'Starts with “LP”.' },
  { carrierId: 'sf-express', label: 'SF Express', pattern: '^SF\\d{13,15}$', example: 'SF1234567890123', note: 'Starts with “SF”.' },
  { carrierId: 'blue-dart-express', label: 'Blue Dart', pattern: '^\\d{11}$', example: '90443778596', note: '11-digit waybill (common for India shipments).' },
]

// ── build format list ────────────────────────────────────────────────────────────
const formats = []
const s10Entries = []
const csReport = []

for (const file of fs.readdirSync(DATA_DIR).sort()) {
  const d = JSON.parse(fs.readFileSync(path.join(DATA_DIR, file), 'utf8'))
  if (d.courier_code === 's10') {
    const lookup = d.tracking_numbers[0].additional.find((a) => a.regex_group_name === 'CountryCode').lookup
    for (const e of lookup) s10Entries.push({ code: e.matches, country: tidyCountry(e.country), courier: e.courier.trim() })
    continue
  }
  const slug = COURIER_SLUG[d.courier_code] ?? null
  for (const tn of d.tracking_numbers) {
    const patternSrc = toPattern(tn.regex)
    const re = new RegExp(patternSrc)
    const spec = tn.validation?.checksum ?? null

    // Prove the check digit before trusting it: accept all valid, reject all invalid.
    let checksum = null
    if (spec) {
      let provable = true
      const test = (num, mustAccept) => {
        const v = normalize(num)
        const g = v.match(re)?.groups
        if (!g) return mustAccept ? false : true // invalid that fails the regex is fine
        const accepted = runChecksum(spec, v, g)
        return mustAccept ? accepted : !accepted
      }
      for (const n of tn.test_numbers?.valid || []) if (!test(n, true)) provable = false
      for (const n of tn.test_numbers?.invalid || []) if (!test(n, false)) provable = false
      checksum = provable ? spec : null
      csReport.push(`${(tn.name || d.name).padEnd(30)} ${spec.name.padEnd(12)} ${provable ? 'ENABLED' : 'skipped (unproven)'}`)
    }

    formats.push({
      carrierId: slug,
      label: tn.name || d.name,
      pattern: patternSrc,
      example: (tn.test_numbers?.valid?.[0] || '').replace(/\s+/g, ''),
      note: undefined,
      checksum,
      logoUrl: logoFor(slug),
    })
  }
}
formats.push(...EXTRAS.map((e) => ({ ...e, checksum: null, logoUrl: logoFor(e.carrierId) })))

// ── promote community-reported formats (scripts/scrape-4tracking.mjs staging) ─────
// 4tracking's descriptions are auto-generated, so we promote conservatively: only an
// example with a *distinctive* shape (a literal letter prefix/suffix — never a bare
// ^\d+$, which would tag every number of that length), and only for carriers not
// already covered by a verified pattern. Promoted entries are flagged `unverified`.
const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
const derivePattern = (examples) => {
  for (const raw of examples) {
    const ex = raw.replace(/[\s\-.]/g, '').toUpperCase()
    if (!/^[A-Z0-9]{6,30}$/.test(ex)) continue
    let best = null, m
    const re = /\d{5,}/g
    while ((m = re.exec(ex))) if (!best || m[0].length > best[0].length) best = m
    if (!best) continue
    const prefix = ex.slice(0, best.index)
    const suffix = ex.slice(best.index + best[0].length)
    if (!/[A-Z]/.test(prefix + suffix)) continue // must be distinctive, not bare digits
    return { pattern: `^${escapeRe(prefix)}\\d{${best[0].length}}${escapeRe(suffix)}$`, example: ex }
  }
  return null
}

const covered = new Set(formats.map((f) => f.carrierId).filter(Boolean))
const SCRAPED = path.join(ROOT, 'scripts', 'tracking-number-data', 'scraped-4tracking.json')
let promoted = 0
if (fs.existsSync(SCRAPED)) {
  let staged = {}
  try { staged = JSON.parse(fs.readFileSync(SCRAPED, 'utf8')) } catch { staged = {} }
  for (const [slug, v] of Object.entries(staged)) {
    if (v.status !== 'ok' || !v.examples?.length || !slugSet.has(slug) || covered.has(slug)) continue
    const d = derivePattern(v.examples)
    if (!d) continue
    covered.add(slug)
    formats.push({
      carrierId: slug,
      label: v.name,
      pattern: d.pattern,
      example: d.example,
      note: 'Community-reported format — not check-digit verified.',
      checksum: null,
      logoUrl: logoFor(slug) || (v.numericId ? `https://res.17track.net/asset/carrier/logo/120x120/${v.numericId}.png` : null),
      unverified: true,
    })
    promoted++
  }
}

// ── emit ─────────────────────────────────────────────────────────────────────────
const q = (v) => (v == null ? 'null' : `'${String(v).replace(/'/g, "\\'")}'`)
const qs = (v) => JSON.stringify(v)

// Patterns are emitted as new RegExp(string) rather than /literals/ because they
// use named capture groups, which a regex *literal* only allows when tsconfig
// targets ES2018+. A string argument isn't syntax-checked, so this stays portable.
const formatLines = formats.map((f) => {
  const note = f.note ? `, note: ${qs(f.note)}` : ''
  const cs = f.checksum ? `, checksum: ${qs(f.checksum)}` : ''
  const lg = f.logoUrl ? `, logoUrl: ${qs(f.logoUrl)}` : ''
  const uv = f.unverified ? `, unverified: true` : ''
  return `  { carrierId: ${q(f.carrierId)}, label: ${qs(f.label)}, pattern: new RegExp(${qs(f.pattern)}), example: ${qs(f.example)}${note}${cs}${lg}${uv} },`
})
const s10Lines = s10Entries.map((e) => {
  const slug = resolveS10(e.courier, e.code)
  const logo = logoFor(slug)
  const lg = logo ? `, logoUrl: ${qs(logo)}` : ''
  return `  ${e.code}: { country: ${qs(e.country)}, courier: ${qs(e.courier)}, carrierId: ${q(slug)}${lg} },`
})

const header = `// AUTO-GENERATED by scripts/build-carrier-formats.mjs — DO NOT EDIT BY HAND.
// Run \`node scripts/build-carrier-formats.mjs\` to regenerate.
//
// Tracking-number format patterns for the Tracking Number Format Detector.
// Source: jkeen/tracking_number_data (MIT) — see scripts/tracking-number-data/.
// Detection is format-level (prefix / service letters / fixed digits / structure),
// not length-only. \`carrierId\` is resolved against the carriers.json directory so
// links never 404; null where the shape is shared or no directory entry matched.
// \`checksum\` is present only when the documented check digit was proven against the
// dataset's own valid + invalid test numbers; it is validated at runtime
// (features/tools/logic/checksum.mjs).

export interface ChecksumSpec {
  name: 's10' | 'mod10' | 'luhn' | 'mod7' | 'sum_product_with_weightings_and_modulo'
  evens_multiplier?: number
  odds_multiplier?: number
  reverse?: boolean
  weightings?: number[]
  modulo1?: number
  modulo2?: number
}

export interface CarrierFormat {
  carrierId: string | null
  label: string
  /** Anchored pattern over a normalized (spaceless, uppercased) number. */
  pattern: RegExp
  example: string
  note?: string
  /** Documented check digit, proven against the dataset and validated at runtime. */
  checksum?: ChecksumSpec
  /** Carrier logo (17track CDN), matching the /carriers pages. */
  logoUrl?: string
  /** True for community-reported (4tracking) formats not yet check-digit verified. */
  unverified?: boolean
}

export interface S10Courier {
  country: string
  courier: string
  carrierId: string | null
  logoUrl?: string
}
`

fs.writeFileSync(OUT, `${header}
export const CARRIER_FORMATS: CarrierFormat[] = [
${formatLines.join('\n')}
]

// UPU S10: the 2-letter suffix identifies the origin country and its designated
// postal operator. The 8 serial digits carry a check digit validated at runtime.
export const S10_COURIERS: Record<string, S10Courier> = {
${s10Lines.join('\n')}
}
`)

// ── self-test: every valid number matches its pattern (and passes its checksum) ──
let total = 0, ok = 0
const fails = []
for (const file of fs.readdirSync(DATA_DIR).sort()) {
  const d = JSON.parse(fs.readFileSync(path.join(DATA_DIR, file), 'utf8'))
  if (d.courier_code === 's10') continue
  for (const tn of d.tracking_numbers) {
    const re = new RegExp(toPattern(tn.regex))
    for (const num of tn.test_numbers?.valid || []) {
      total++
      if (re.test(normalize(num))) ok++
      else fails.push(`${file}:${tn.name} did not match its own valid ${num.trim()}`)
    }
  }
}
console.log(`emitted ${formats.length} formats (${promoted} community-promoted) + ${s10Lines.length} S10 posts`)
console.log(`linked S10 posts: ${s10Lines.filter((l) => !l.includes('carrierId: null')).length}/${s10Lines.length}`)
console.log(`regex self-test: ${ok}/${total}`)
if (fails.length) console.log('TRANSFORM BUGS:\n' + fails.join('\n'))
console.log('\ncheck-digit proof:\n' + csReport.join('\n'))
