import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Breadcrumbs } from '@/components/layout/Breadcrumbs'
import { JsonLd } from '@/components/seo/JsonLd'
import {
  decodeWpEntities,
  getWpPostBySlug,
  listWpPosts,
  rewriteWpContentLinks,
  stripHtml,
  wpAuthor,
  wpFeaturedImage,
  wpPostSlugSegments,
  wpPostText,
  wpPrimaryCategory,
} from '@/lib/api/wordpress'
import { absoluteUrl, buildPageMetadata } from '@/lib/seo/metadata'
import { breadcrumbLd } from '@/lib/seo/jsonLd'
import { HERO_H1_CLASS } from '@/lib/ui/headings'
import { cn } from '@/lib/utils/cn'

// WordPress uses date-based permalinks (/2026/05/08/hello-world), so the on-site
// path is multi-segment. The last segment is the unique slug we query the WP API
// with; the full segment list is the canonical path under /blogs.
export const revalidate = 600

interface PageProps {
  params: Promise<{ slug: string[] }>
}

export async function generateStaticParams() {
  try {
    const { posts } = await listWpPosts({ page: 1, perPage: 100 })
    return posts.map((post) => ({ slug: wpPostSlugSegments(post) }))
  } catch {
    return []
  }
}

const dateFormatter = new Intl.DateTimeFormat('en-US', {
  year: 'numeric',
  month: 'long',
  day: 'numeric',
})

function lastSegment(segments: string[]): string {
  return segments[segments.length - 1] ?? ''
}

function truncate(text: string, max: number): string {
  if (text.length <= max) return text
  const slice = text.slice(0, max - 1)
  const lastSpace = slice.lastIndexOf(' ')
  return `${(lastSpace > 0 ? slice.slice(0, lastSpace) : slice).trimEnd()}…`
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params
  const post = await getWpPostBySlug(lastSegment(slug))

  if (!post) {
    return {
      title: 'Article not found — Parceler',
      robots: { index: false, follow: true },
    }
  }

  const title = decodeWpEntities(stripHtml(post.title.rendered))
  const description = truncate(wpPostText(post.excerpt.rendered), 160)
  const image = wpFeaturedImage(post, 'large')
  // Canonical to the post's own permalink path, not the requested one, so a
  // stray/incorrect date path can't create a duplicate.
  const path = `/blogs/${wpPostSlugSegments(post).join('/')}`

  return buildPageMetadata({
    title,
    description,
    path,
    image: image?.src,
  })
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params
  const post = await getWpPostBySlug(lastSegment(slug))
  if (!post) notFound()

  const title = decodeWpEntities(stripHtml(post.title.rendered))
  const description = truncate(wpPostText(post.excerpt.rendered), 160)
  const image = wpFeaturedImage(post, 'large')
  const author = wpAuthor(post)
  const category = wpPrimaryCategory(post)
  const date = new Date(post.date)
  const dateLabel = Number.isNaN(date.getTime())
    ? ''
    : dateFormatter.format(date)
  const path = `/blogs/${wpPostSlugSegments(post).join('/')}`
  const content = rewriteWpContentLinks(post.content.rendered)

  return (
    <main>
      <JsonLd
        data={breadcrumbLd([
          { name: 'Blog', path: '/blogs' },
          { name: title, path },
        ])}
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          headline: title,
          description,
          datePublished: post.date,
          dateModified: post.modified || post.date,
          url: absoluteUrl(path),
          mainEntityOfPage: { '@type': 'WebPage', '@id': absoluteUrl(path) },
          ...(image?.src ? { image: image.src } : {}),
          ...(author?.name
            ? {
                author: {
                  '@type': 'Person',
                  name: decodeWpEntities(author.name),
                },
              }
            : {}),
          publisher: {
            '@type': 'Organization',
            name: 'Parceler',
            logo: { '@type': 'ImageObject', url: absoluteUrl('/logo.png') },
          },
        }}
      />

      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'Blog', href: '/blogs' },
          { label: title },
        ]}
      />

      <article className="mx-auto w-full max-w-[760px] px-6 py-10">
        <header>
          {category?.name && (
            <span className="text-xs font-semibold uppercase tracking-wider text-orange">
              {decodeWpEntities(category.name)}
            </span>
          )}
          <h1 className={cn('mt-3', HERO_H1_CLASS)}>
            {title}
          </h1>
          <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-muted">
            {author?.name && <span>By {decodeWpEntities(author.name)}</span>}
            {author?.name && dateLabel && (
              <span aria-hidden className="text-border">
                •
              </span>
            )}
            {dateLabel && <time dateTime={post.date}>{dateLabel}</time>}
          </div>
        </header>

        {image && (
          <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-2xl bg-bg">
            <Image
              src={image.src}
              alt={image.alt || title}
              fill
              sizes="(min-width: 768px) 760px, 100vw"
              className="object-cover"
              priority
            />
          </div>
        )}

        {/* Content comes from our own headless WordPress (trusted source). */}
        <div
          className="blog-content mt-10"
          dangerouslySetInnerHTML={{ __html: content }}
        />

        <div className="mt-12 border-t border-border pt-6">
          <Link
            href="/blogs"
            className="inline-flex items-center gap-2 text-sm font-semibold text-orange hover:underline"
          >
            ← Back to all articles
          </Link>
        </div>
      </article>
    </main>
  )
}
