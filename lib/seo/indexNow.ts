import { SITE_URL } from '@/lib/constants'

// IndexNow lets us notify participating engines the instant a URL is published
// or meaningfully changed, instead of waiting for the next crawl.
//
// Honoured by: Bing, Yandex, Naver, Seznam.cz and Yep (one submission fans out
// to all of them). NOT used by Google — Google still discovers URLs via the
// sitemap + internal links — so treat this as a Bing/Yandex accelerator, not a
// Google one.
//
// Setup: the key below is published as a plain-text file at
//   https://parceler.com/<INDEXNOW_KEY>.txt
// (see public/0f3a9c7d5e21b46089ac1f7b2d846e35.txt). The file's contents must
// stay byte-identical to INDEXNOW_KEY or engines reject the submission.

export const INDEXNOW_KEY = '0f3a9c7d5e21b46089ac1f7b2d846e35'

const INDEXNOW_ENDPOINT = 'https://api.indexnow.org/indexnow'

/** Per-request URL cap recommended by the IndexNow spec. */
const MAX_URLS_PER_REQUEST = 10_000

function host(): string {
  return new URL(SITE_URL).host
}

/**
 * Submit one or more URLs to IndexNow. Returns the HTTP status (200/202 = ok).
 * Safe to call from a server context (route handler, server action) or a Node
 * script — never from the browser, since it would leak nothing useful and CORS
 * would block it anyway. No-ops on an empty list.
 */
export async function submitToIndexNow(urls: string[]): Promise<number | null> {
  const urlList = urls.filter(Boolean).slice(0, MAX_URLS_PER_REQUEST)
  if (urlList.length === 0) return null

  const res = await fetch(INDEXNOW_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({
      host: host(),
      key: INDEXNOW_KEY,
      keyLocation: `${SITE_URL}/${INDEXNOW_KEY}.txt`,
      urlList,
    }),
  })

  return res.status
}
