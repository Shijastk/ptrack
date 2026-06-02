import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const WP_HOST = 'blog.parceler.com'
const WP_ORIGIN = `https://${WP_HOST}`

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

  // /blogs (root) is rendered by the Next listing page.
  // /blogs/* (individual posts and WP assets) is proxied to WordPress.
  // /blogs/sitemap.xml is the exception: it's served by the Next route
  // (app/blogs/sitemap.ts) so it lists single-host parceler.com/blogs URLs.
  // Proxying it would return WordPress's own sitemap (blog.parceler.com URLs),
  // exposing the same posts on two hosts — duplicate content with no canonical.
  if (pathname.startsWith('/blogs/') && pathname !== '/blogs/sitemap.xml') {
    return proxyWordPress(request)
  }

  const requestHeaders = new Headers(request.headers)
  requestHeaders.set('x-pathname', pathname)
  return NextResponse.next({
    request: { headers: requestHeaders },
  })
}

async function proxyWordPress(request: NextRequest) {
  const { pathname } = request.nextUrl
  const wpPath = pathname.replace(/^\/blogs/, '') || '/'
  const wpUrl = new URL(wpPath, WP_ORIGIN)
  wpUrl.search = request.nextUrl.search

  const headers = new Headers()
  headers.set('Host', WP_HOST)
  headers.set('X-Forwarded-Host', request.headers.get('host') || '')
  headers.set('X-Forwarded-Proto', 'https')
  const cookie = request.headers.get('cookie')
  if (cookie) headers.set('Cookie', cookie)

  let wpResponse = await fetch(wpUrl.toString(), {
    method: request.method,
    headers,
    redirect: 'manual',
  })

  let redirectCount = 0
  while (
    [301, 302, 307, 308].includes(wpResponse.status) &&
    redirectCount < 5
  ) {
    const location = wpResponse.headers.get('location')
    if (!location) break

    const redirectUrl = new URL(location, wpUrl)
    if (redirectUrl.hostname !== WP_HOST) {
      const rewritten = rewriteUrl(location)
      return NextResponse.redirect(
        new URL(rewritten, request.url),
        wpResponse.status,
      )
    }

    wpResponse = await fetch(redirectUrl.toString(), {
      method: request.method,
      headers,
      redirect: 'manual',
    })
    redirectCount++
  }

  const contentType = wpResponse.headers.get('content-type') || ''

  if (contentType.includes('text/html')) {
    const html = await wpResponse.text()
    const response = new NextResponse(rewriteHtml(html), {
      status: wpResponse.status,
      headers: { 'content-type': contentType },
    })

    wpResponse.headers.getSetCookie?.().forEach((c) => {
      response.headers.append('set-cookie', c)
    })

    return response
  }

  return new NextResponse(wpResponse.body, {
    status: wpResponse.status,
    headers: {
      'content-type': contentType,
      'cache-control':
        wpResponse.headers.get('cache-control') || 'public, max-age=3600',
    },
  })
}

function rewriteUrl(url: string): string {
  return url
    .replace(`https://${WP_HOST}`, '/blogs')
    .replace(`http://${WP_HOST}`, '/blogs')
}

function rewriteHtml(html: string): string {
  return html
    .replace(new RegExp(`https?://${escapeRegex(WP_HOST)}`, 'g'), '/blogs')
    .replace(
      new RegExp(`https?:\\\\/\\\\/${escapeRegex(WP_HOST)}`, 'g'),
      '\\/\\/blogs',
    )
}

function escapeRegex(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
}
