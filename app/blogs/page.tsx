import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { JsonLd } from '@/components/seo/JsonLd'
import { BlogsListPage } from '@/features/blogs/components/BlogsListPage'
import { toBlogViewModel } from '@/features/blogs/lib/blogViewModel'
import { listWpPosts } from '@/lib/api/wordpress'
import { buildPageMetadata } from '@/lib/seo/metadata'
import { breadcrumbLd, collectionPageLd, itemListLd } from '@/lib/seo/jsonLd'

const PAGE_SIZE = 6

type Props = { searchParams: Promise<{ page?: string }> }

export async function generateMetadata({
  searchParams,
}: Props): Promise<Metadata> {
  const { page: pageParam } = await searchParams
  const page = Math.max(1, parseInt(pageParam ?? '1', 10) || 1)
  const path = page > 1 ? `/blogs?page=${page}` : '/blogs'

  return buildPageMetadata({
    title: page > 1 ? `Blog — Page ${page}` : 'Parceler Blog',
    description:
      'Carrier guides, shipping insights, and tracking tips from the Parceler team.',
    path,
    keywords: [
      'parcel tracking blog',
      'shipping guides',
      'carrier tips',
      'logistics insights',
    ],
  })
}

export default async function Page({ searchParams }: Props) {
  const { page: pageParam } = await searchParams
  const page = Math.max(1, parseInt(pageParam ?? '1', 10) || 1)

  const { posts, total, totalPages } = await listWpPosts({
    page,
    perPage: PAGE_SIZE,
  })

  if (page > 1 && posts.length === 0) notFound()

  const blogs = posts.map(toBlogViewModel)
  const safeTotalPages = Math.max(totalPages, 1)

  const buildHref = (p: number) => (p === 1 ? '/blogs' : `/blogs?page=${p}`)

  const pageLd = collectionPageLd({
    name: 'Parceler Blog',
    description:
      'Carrier guides, shipping insights, and tracking tips from the Parceler team.',
    path: '/blogs',
    count: total,
  })
  const crumbsLd = breadcrumbLd([
    { name: 'Home', path: '/' },
    { name: 'Blog', path: '/blogs' },
  ])
  const listLd = itemListLd({
    path: '/blogs',
    items: blogs.map((blog) => ({ name: blog.title, path: blog.href })),
  })

  return (
    <>
      <JsonLd data={pageLd} />
      <JsonLd data={crumbsLd} />
      <JsonLd data={listLd} />
      <BlogsListPage
        blogs={blogs}
        total={total}
        pagination={{
          page,
          totalPages: safeTotalPages,
          buildHref,
        }}
      />
    </>
  )
}
