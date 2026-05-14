const WP_HOST = 'blog.parceler.com'
const WP_ORIGIN = `https://${WP_HOST}`
const WP_API_BASE = `${WP_ORIGIN}/wp-json/wp/v2`

const DEFAULT_PER_PAGE = 6
const DEFAULT_REVALIDATE = 600

export type WpRendered = { rendered: string }

export type WpAuthor = {
  id: number
  name: string
  slug: string
  avatar_urls?: Record<string, string>
}

export type WpTerm = {
  id: number
  name: string
  slug: string
  taxonomy: string
  link: string
}

export type WpFeaturedMedia = {
  id: number
  source_url: string
  alt_text?: string
  media_details?: {
    width?: number
    height?: number
    sizes?: Record<string, { source_url: string; width: number; height: number }>
  }
}

export type WpPost = {
  id: number
  date: string
  modified: string
  slug: string
  link: string
  title: WpRendered
  excerpt: WpRendered
  content: WpRendered
  author: number
  featured_media: number
  categories: number[]
  tags: number[]
  _embedded?: {
    author?: WpAuthor[]
    'wp:term'?: WpTerm[][]
    'wp:featuredmedia'?: WpFeaturedMedia[]
  }
}

export type WpPostsResponse = {
  posts: WpPost[]
  total: number
  totalPages: number
  page: number
  perPage: number
}

export type ListPostsParams = {
  page?: number
  perPage?: number
  search?: string
  categories?: number[]
  tags?: number[]
}

type FetchOpts = {
  revalidate?: number | false
  tags?: string[]
}

export async function listWpPosts(
  params: ListPostsParams = {},
  opts: FetchOpts = {},
): Promise<WpPostsResponse> {
  const page = Math.max(1, params.page ?? 1)
  const perPage = Math.max(1, Math.min(100, params.perPage ?? DEFAULT_PER_PAGE))

  const url = new URL(`${WP_API_BASE}/posts`)
  url.searchParams.set('page', String(page))
  url.searchParams.set('per_page', String(perPage))
  url.searchParams.set('_embed', 'true')
  if (params.search) url.searchParams.set('search', params.search)
  if (params.categories?.length)
    url.searchParams.set('categories', params.categories.join(','))
  if (params.tags?.length) url.searchParams.set('tags', params.tags.join(','))

  const res = await fetch(url.toString(), {
    headers: { Accept: 'application/json' },
    next: {
      revalidate: opts.revalidate ?? DEFAULT_REVALIDATE,
      tags: opts.tags ?? ['blogs', `blogs:page:${page}`],
    },
  })

  if (res.status === 400) {
    return { posts: [], total: 0, totalPages: 0, page, perPage }
  }
  if (!res.ok) {
    throw new Error(
      `WordPress posts fetch failed: ${res.status} ${res.statusText}`,
    )
  }

  const posts = (await res.json()) as WpPost[]
  const total = Number(res.headers.get('x-wp-total') ?? posts.length)
  const totalPages = Number(res.headers.get('x-wp-totalpages') ?? 1)

  return { posts, total, totalPages, page, perPage }
}

export function wpPostHref(post: WpPost): string {
  try {
    const u = new URL(post.link)
    if (u.hostname === WP_HOST) {
      return `/blogs${u.pathname}${u.search}`
    }
  } catch {
    // fall through
  }
  return `/blogs/${post.slug}`
}

export function wpFeaturedImage(
  post: WpPost,
  preferredSize: 'medium' | 'medium_large' | 'large' | 'full' = 'medium_large',
): { src: string; alt: string; width?: number; height?: number } | null {
  const media = post._embedded?.['wp:featuredmedia']?.[0]
  if (!media?.source_url) return null

  const sized = media.media_details?.sizes?.[preferredSize]
  if (sized?.source_url) {
    return {
      src: sized.source_url,
      alt: media.alt_text || '',
      width: sized.width,
      height: sized.height,
    }
  }

  return {
    src: media.source_url,
    alt: media.alt_text || '',
    width: media.media_details?.width,
    height: media.media_details?.height,
  }
}

export function wpPrimaryCategory(post: WpPost): WpTerm | null {
  const termGroups = post._embedded?.['wp:term'] ?? []
  for (const group of termGroups) {
    const category = group.find((term) => term.taxonomy === 'category')
    if (category) return category
  }
  return null
}

export function wpAuthor(post: WpPost): WpAuthor | null {
  return post._embedded?.author?.[0] ?? null
}

export function decodeWpEntities(html: string): string {
  return html
    .replace(/&#(\d+);/g, (_, code: string) => String.fromCharCode(Number(code)))
    .replace(/&#x([0-9a-fA-F]+);/g, (_, code: string) =>
      String.fromCharCode(parseInt(code, 16)),
    )
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&nbsp;/g, ' ')
}

export function stripHtml(html: string): string {
  return html.replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim()
}

export function wpPostText(rendered: string): string {
  return decodeWpEntities(stripHtml(rendered))
}
