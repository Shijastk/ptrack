import { cn } from '@/shared/utils/cn'
import { ReactNode } from 'react'

interface SectionHeaderProps {
  tag: string
  tagIcon?: ReactNode
  title: string
  subtitle?: string
  className?: string
  titleClassName?: string
}

export const SectionHeader = ({
  tag,
  tagIcon,
  title,
  subtitle,
  className,
  titleClassName,
}: SectionHeaderProps) => {
  return (
    <div className={cn('flex flex-col items-center text-center', className)}>
      <div className="inline-flex items-center gap-1.5 rounded-full bg-gray-100 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-gray-700">
        <span className="h-1.5 w-1.5 rounded-full bg-orange" aria-hidden="true" />
        {tagIcon}
        <span>{tag}</span>
      </div>

      <h2
        className={cn(
          'mt-4 text-3xl font-bold tracking-tight text-navy md:text-4xl',
          titleClassName,
        )}
      >
        {title}
      </h2>

      {subtitle && (
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
          {subtitle}
        </p>
      )}
    </div>
  )
}
