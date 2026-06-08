// Notify IndexNow (Bing, Yandex, Naver, Seznam, Yep — NOT Google) of every URL
// currently in the sitemaps. Run after a deploy that adds/changes pages:
//
//   SITE_URL=https://parceler.com node scripts/ping-indexnow.mjs
//
// It reads the live sitemap index, expands every child sitemap, and submits the
// collected URLs. Google is intentionally not pinged here — it discovers URLs
// from the sitemap + internal links and does not support IndexNow.

const SITE_URL = (process.env.SITE_URL ?? 'https://parceler.com').replace(/\/$/, '')
const INDEXNOW_KEY = '0f3a9c7d5e21b46089ac1f7b2d846e35'
const INDEXNOW_ENDPOINT = 'https://api.indexnow.org/indexnow'
const HOST = new URL(SITE_URL).host

function extractLocs(xml) {
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) =>
    m[1].trim().replace(/&amp;/g, '&'),
  )
}

async function fetchText(url) {
  const res = await fetch(url, { headers: { 'User-Agent': 'parceler-indexnow' } })
  if (!res.ok) throw new Error(`GET ${url} → ${res.status}`)
  return res.text()
}

async function collectUrls() {
  const indexXml = await fetchText(`${SITE_URL}/sitemap.xml`)
  const childSitemaps = extractLocs(indexXml)

  const urls = new Set()
  for (const child of childSitemaps) {
    try {
      const xml = await fetchText(child)
      for (const loc of extractLocs(xml)) urls.add(loc)
    } catch (err) {
      console.warn(`! skipped ${child}: ${err.message}`)
    }
  }
  return [...urls]
}

async function submit(urlList) {
  const res = await fetch(INDEXNOW_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({
      host: HOST,
      key: INDEXNOW_KEY,
      keyLocation: `${SITE_URL}/${INDEXNOW_KEY}.txt`,
      urlList,
    }),
  })
  return res.status
}

const urls = await collectUrls()
if (urls.length === 0) {
  console.error('No URLs found in sitemaps — nothing to submit.')
  process.exit(1)
}

// IndexNow accepts up to 10,000 URLs per request; chunk to stay well under it.
const CHUNK = 5_000
for (let i = 0; i < urls.length; i += CHUNK) {
  const batch = urls.slice(i, i + CHUNK)
  const status = await submit(batch)
  console.log(`Submitted ${batch.length} URLs → IndexNow responded ${status}`)
}
console.log(`Done. ${urls.length} URL(s) total for ${HOST}.`)
