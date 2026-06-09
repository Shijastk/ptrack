import { BlogCard } from './BlogCard'
import { Pagination } from './Pagination'
import type { BlogViewModel } from '@/features/blogs/lib/blogViewModel'

interface PaginationProps {
  page: number
  totalPages: number
  buildHref: (page: number) => string
}

interface BlogsGridProps {
  blogs: BlogViewModel[]
  pagination?: PaginationProps
}

export const BlogsGrid = ({ blogs, pagination }: BlogsGridProps) => {
  return (
    <section className="mx-auto w-full max-w-[1280px] px-6 pb-20 pt-12">
      {blogs.length === 0 ? (
        <p className="rounded-xl border border-border bg-bg px-6 py-12 text-center text-sm text-muted">
          No posts yet — check back soon.
        </p>
      ) : (
        <>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {blogs.map((blog) => (
              <BlogCard key={blog.id} blog={blog} />
            ))}
          </div>
          {pagination && (
            <Pagination
              page={pagination.page}
              totalPages={pagination.totalPages}
              buildHref={pagination.buildHref}
            />
          )}
        </>
      )}
    </section>
  )
}
