// Scrapes tracking-number FORMAT hints + example numbers for the carriers in
// carriers.json from 4tracking.net (the only one of track.global / 17track.net /
// 4tracking.net that publishes per-carrier format text — the other two were checked
// and expose none).
//
//   node scripts/scrape-4tracking.mjs [--limit N] [--offset N] [--delay MS] [--force] [--only slug,slug]
//
// Output: scripts/tracking-number-data/scraped-4tracking.json (a REVIEW STAGING file).
//
// ⚠️  IMPORTANT — do NOT pipe this straight into the detector. 4tracking's format
// descriptions are auto-generated SEO text. Some are accurate (Royal Mail → real S10
// format); others look inferred from the carrier code (e.g. "17EXP" + 10 digits) and
// may be fabricated. Every entry here is marked needsReview. A human should confirm a
// format (ideally against a real tracking number) before adding it to
// scripts/build-carrier-formats.mjs. The jkeen-derived patterns remain the trusted,
// test-number-proven source.

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const OUT = path.join(ROOT, 'scripts', 'tracking-number-data', 'scraped-4tracking.json')
const BASE = 'https://www.4tracking.net/en/carriers/'

const args = process.argv.slice(2)
const flag = (name, def) => {
  const i = args.indexOf(`--${name}`)
  return i === -1 ? def : args[i + 1]
}
const has = (name) => args.includes(`--${name}`)
const LIMIT = Number(flag('limit', Infinity))
const OFFSET = Number(flag('offset', 0))
const DELAY = Number(flag('delay', 600))
const FORCE = has('force')
const ONLY = flag('only', null)?.split(',').map((s) => s.trim()).filter(Boolean) ?? null

const slugify = (name) =>
  name.normalize('NFKD').replace(/[̀-ͯ]/g, '').toLowerCase()
    .replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')

// ── carrier list (unique by id, like carrierSource.ts) ──
const carriers = JSON.parse(fs.readFileSync(path.join(ROOT, 'carriers.json'), 'utf8')).data
const seen = new Set()
let list = []
for (const r of carriers) {
  if (seen.has(r.id)) continue
  seen.add(r.id)
  list.push({ numericId: r.id, name: r.name, slug: slugify(r.name) })
}
if (ONLY) list = list.filter((c) => ONLY.includes(c.slug))

// ── resume from prior run ──
const results = fs.existsSync(OUT) ? JSON.parse(fs.readFileSync(OUT, 'utf8')) : {}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

// ── extraction helpers ──
const collectText = (html) => {
  const texts = []
  // JSON-LD blocks (4tracking puts the format text in FAQPage answers)
  const re = /<script[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi
  let m
  while ((m = re.exec(html))) {
    try {
      const walk = (n) => {
        if (!n || typeof n !== 'object') return
        if (typeof n.text === 'string') texts.push(n.text)
        if (typeof n.description === 'string') texts.push(n.description)
        for (const v of Object.values(n)) {
          if (Array.isArray(v)) v.forEach(walk)
          else if (typeof v === 'object') walk(v)
        }
      }
      walk(JSON.parse(m[1]))
    } catch { /* ignore malformed block */ }
  }
  // meta description fallback
  const md = html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']+)["']/i)
  if (md) texts.push(md[1])
  // body text fallback (some pages keep the format prose in the page body, not JSON-LD)
  const body = html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&[a-z]+;/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim()
  if (body) texts.push(body)
  return texts
}

const FORMAT_HINT = /(tracking number|track(?:ing)? code|consignment|waybill)/i
// A *concrete* shape signal — not just the word "format". This is what separates a
// real format description from generic boilerplate ("enter your tracking number…").
const CONCRETE = /(\d+\s*(?:to|-|–|or)?\s*\d*\s*(?:digit|character|letter)|starts? with|begins? with|\bprefix\b|\bsuffix\b|consists? of|e\.g\.|for example)/i

const extractExamples = (text) => {
  const out = new Set()
  // tokens after "e.g." / "for example" / "such as"
  const re = /(?:e\.g\.?,?|for example,?|such as,?|like)\s*\(?\s*([A-Z0-9][A-Z0-9 ]{4,28}?[A-Z0-9])\s*[).,;]/gi
  let m
  while ((m = re.exec(text))) {
    const tok = m[1].replace(/\s+/g, '')
    if (/\d/.test(tok) && /^[A-Z0-9]{6,30}$/.test(tok)) out.add(tok)
  }
  return [...out]
}

// naive candidate regex from an example: digit runs -> \d{n}, letter runs kept literal
const candidateRegex = (ex) => {
  if (!ex) return null
  let out = '^'
  let i = 0
  while (i < ex.length) {
    const c = ex[i]
    if (/\d/.test(c)) {
      let j = i
      while (j < ex.length && /\d/.test(ex[j])) j++
      out += `\\d{${j - i}}`
      i = j
    } else {
      out += c
      i++
    }
  }
  return out + '$'
}

const pickFormatSentence = (texts) => {
  for (const t of texts) {
    for (const s of t.split(/(?<=[.!?])\s+/)) {
      if (s.length < 240 && FORMAT_HINT.test(s) && CONCRETE.test(s)) return s.trim()
    }
  }
  return null
}

// ── run ──
const todo = list.slice(OFFSET, OFFSET + (LIMIT === Infinity ? list.length : LIMIT))
let done = 0, hits = 0, miss = 0, errors = 0
console.log(`scraping ${todo.length} carriers (of ${list.length}); delay ${DELAY}ms; output ${path.relative(ROOT, OUT)}`)

for (const c of todo) {
  if (!FORCE && results[c.slug]?.status === 'ok') { done++; continue }
  const url = BASE + c.slug
  try {
    const res = await fetch(url, { headers: { 'user-agent': 'Mozilla/5.0 (carrier-format-research)' } })
    if (res.status !== 200) {
      results[c.slug] = { name: c.name, numericId: c.numericId, url, status: 'http_' + res.status }
      miss++
    } else {
      const html = await res.text()
      const texts = collectText(html)
      const sentence = pickFormatSentence(texts)
      const examples = extractExamples(texts.join('  '))
      if (sentence || examples.length) {
        results[c.slug] = {
          name: c.name, numericId: c.numericId, url, status: 'ok',
          formatText: sentence, examples,
          candidateRegex: candidateRegex(examples[0]),
          needsReview: true,
        }
        hits++
      } else {
        results[c.slug] = { name: c.name, numericId: c.numericId, url, status: 'no_format' }
        miss++
      }
    }
  } catch (e) {
    results[c.slug] = { name: c.name, numericId: c.numericId, url, status: 'error', error: String(e.message) }
    errors++
  }
  done++
  if (done % 10 === 0 || done === todo.length) {
    fs.writeFileSync(OUT, JSON.stringify(results, null, 2))
    process.stdout.write(`\r  ${done}/${todo.length}  hits:${hits} miss:${miss} err:${errors}   `)
  }
  await sleep(DELAY)
}
fs.writeFileSync(OUT, JSON.stringify(results, null, 2))
console.log(`\ndone. format hits: ${hits}, no-format/404: ${miss}, errors: ${errors}`)
console.log(`review the staging file before promoting anything: ${path.relative(ROOT, OUT)}`)
