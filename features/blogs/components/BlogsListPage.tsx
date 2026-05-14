import { Breadcrumbs } from '@/components/layout/Breadcrumbs'
import { BlogsGrid } from './BlogsGrid'
import { BlogsListHero } from './BlogsListHero'
import type { BlogViewModel } from '@/features/blogs/lib/blogViewModel'

interface PaginationProps {
  page: number
  totalPages: number
  buildHref: (page: number) => string
}

interface BlogsListPageProps {
  blogs: BlogViewModel[]
  total: number
  pagination: PaginationProps
}

export const BlogsListPage = ({
  blogs,
  total,
  pagination,
}: BlogsListPageProps) => {
  return (
    <>
      <Breadcrumbs
        items={[{ label: 'Home', href: '/' }, { label: 'Blog' }]}
      />
      <BlogsListHero
        total={total}
        page={pagination.page}
        totalPages={pagination.totalPages}
      />
      <BlogsGrid blogs={blogs} pagination={pagination} />
    </>
  )
}
