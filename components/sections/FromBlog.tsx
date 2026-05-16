'use client'

import Link from 'next/link'
import { useQuery } from '@tanstack/react-query'
import { ArrowRight } from 'lucide-react'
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
      className="bg-bg px-6 py-24"
      aria-labelledby="from-blog-title"
    >
      <div className="mx-auto max-w-[1100px]">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-[560px]">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-3 py-1 text-[11px] uppercase tracking-[0.14em] text-muted">
              From the blog
            </div>
            <h2
              id="from-blog-title"
              className="mt-5 text-[32px] font-semibold leading-[1.1] tracking-[-0.025em] text-navy md:text-[40px]"
            >
              Shipping insights &amp; tracking tips.
            </h2>
          </div>
          <Link
            href="/blogs"
            className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-navy transition-colors hover:text-orange"
          >
            See all posts
            <ArrowRight size={14} strokeWidth={2.5} />
          </Link>
        </div>

        <div
          className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          data-reveal="up"
        >
          {blogs.map((blog) => (
            <BlogCard key={blog.id} blog={blog} />
          ))}
        </div>
      </div>
    </section>
  )
}
