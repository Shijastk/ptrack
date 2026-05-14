'use client'

import Link from 'next/link'
import { useQuery } from '@tanstack/react-query'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { BoxIcon, ArrowRightIcon } from '@/components/ui/Icons'
import { BlogCard } from '@/features/blogs/components/BlogCard'
import {
  toBlogViewModel,
  type BlogViewModel,
} from '@/features/blogs/lib/blogViewModel'
import type { WpPost, WpPostsResponse } from '@/lib/api/wordpress'

type ApiResponse = {
  success: boolean
  data?: WpPostsResponse
  error?: string
}

async function fetchLatestPosts(): Promise<BlogViewModel[]> {
  const res = await fetch('/api/blogs?page=1&per_page=3', {
    headers: { Accept: 'application/json' },
  })
  if (!res.ok) throw new Error(`Failed to fetch posts: ${res.status}`)
  const json = (await res.json()) as ApiResponse
  if (!json.success || !json.data) {
    throw new Error(json.error || 'Failed to load blog posts')
  }
  return json.data.posts.map((post: WpPost) => toBlogViewModel(post))
}

export const FromBlog = () => {
  const { data: blogs, isError } = useQuery({
    queryKey: ['blogs', 'latest', 3],
    queryFn: fetchLatestPosts,
    staleTime: 1000 * 60 * 10,
    retry: 1,
  })

  if (isError || (blogs && blogs.length === 0)) return null
  if (!blogs) return null

  return (
    <section
      className="bg-white px-6 py-20"
      aria-labelledby="from-blog-title"
    >
      <div className="mx-auto max-w-[1160px]">
        <SectionHeader
          tag="From the blog"
          tagIcon={
            <BoxIcon
              width={14}
              height={14}
              strokeWidth="2.5"
              aria-hidden="true"
            />
          }
          title="Shipping insights & tracking tips"
          subtitle="Practical guides, carrier deep-dives, and the latest from the Parceler team."
        />

        <div
          className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          data-reveal="up"
        >
          {blogs.map((blog) => (
            <BlogCard key={blog.id} blog={blog} />
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Link
            href="/blogs"
            className="inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-slate"
          >
            See all posts
            <ArrowRightIcon width={16} height={16} strokeWidth="2.5" />
          </Link>
        </div>
      </div>
    </section>
  )
}
