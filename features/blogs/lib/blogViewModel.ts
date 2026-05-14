import {
  decodeWpEntities,
  stripHtml,
  wpAuthor,
  wpFeaturedImage,
  wpPostHref,
  wpPostText,
  wpPrimaryCategory,
  type WpPost,
} from '@/lib/api/wordpress'

export type BlogViewModel = {
  id: number
  slug: string
  href: string
  title: string
  excerpt: string
  category: string
  authorName: string | null
  authorAvatar: string | null
  dateIso: string
  dateLabel: string
  image: {
    src: string
    alt: string
    width?: number
    height?: number
  } | null
}

const dateFormatter = new Intl.DateTimeFormat('en-US', {
  year: 'numeric',
  month: 'short',
  day: 'numeric',
})

export function toBlogViewModel(post: WpPost): BlogViewModel {
  const featured = wpFeaturedImage(post)
  const author = wpAuthor(post)
  const category = wpPrimaryCategory(post)
  const date = new Date(post.date)
  const dateLabel = Number.isNaN(date.getTime()) ? '' : dateFormatter.format(date)

  return {
    id: post.id,
    slug: post.slug,
    href: wpPostHref(post),
    title: decodeWpEntities(stripHtml(post.title.rendered)),
    excerpt: truncate(wpPostText(post.excerpt.rendered), 180),
    category: category?.name ? decodeWpEntities(category.name) : 'Article',
    authorName: author?.name ? decodeWpEntities(author.name) : null,
    authorAvatar:
      author?.avatar_urls?.['96'] ?? author?.avatar_urls?.['48'] ?? null,
    dateIso: post.date,
    dateLabel,
    image: featured,
  }
}

function truncate(text: string, max: number): string {
  if (text.length <= max) return text
  const slice = text.slice(0, max - 1)
  const lastSpace = slice.lastIndexOf(' ')
  return `${(lastSpace > 0 ? slice.slice(0, lastSpace) : slice).trimEnd()}…`
}
