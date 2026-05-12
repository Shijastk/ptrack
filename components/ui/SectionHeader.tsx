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
      <div className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider text-orange">
        {tagIcon}
        <span>{tag}</span>
      </div>

      <h2
        className={cn(
          'mt-4 text-4xl font-extrabold tracking-tight text-navy md:text-5xl',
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
