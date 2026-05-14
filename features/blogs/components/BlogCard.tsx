import Image from 'next/image'
import Link from 'next/link'
import type { BlogViewModel } from '@/features/blogs/lib/blogViewModel'

interface BlogCardProps {
  blog: BlogViewModel
}

export const BlogCard = ({ blog }: BlogCardProps) => {
  return (
    <Link
      href={blog.href}
      className="group flex flex-col overflow-hidden rounded-xl border border-border bg-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-orange/50 hover:shadow-md"
    >
      <article className="flex h-full flex-col">
        <div className="relative aspect-[16/10] overflow-hidden bg-bg">
          {blog.image ? (
            <Image
              src={blog.image.src}
              alt={blog.image.alt || blog.title}
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
              className="object-cover transition duration-500 group-hover:scale-[1.03]"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-orange-light text-xs font-semibold uppercase tracking-wider text-orange">
              Parceler Blog
            </div>
          )}
        </div>
        <div className="flex flex-1 flex-col gap-3 px-5 py-5">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider text-orange">
            <span>{blog.category}</span>
            {blog.dateLabel && (
              <>
                <span aria-hidden className="text-border">
                  •
                </span>
                <time
                  className="text-muted"
                  dateTime={blog.dateIso}
                >
                  {blog.dateLabel}
                </time>
              </>
            )}
          </div>

          <h3 className="text-lg font-bold leading-snug tracking-tight text-navy">
            {blog.title}
          </h3>

          {blog.excerpt && (
            <p className="line-clamp-3 text-sm leading-relaxed text-muted">
              {blog.excerpt}
            </p>
          )}

          {blog.authorName && (
            <span className="mt-auto pt-2 text-xs text-muted">
              By {blog.authorName}
            </span>
          )}
        </div>
      </article>
    </Link>
  )
}
