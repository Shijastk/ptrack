import { ReactNode } from 'react'
import { cn } from '@/shared/utils/cn'

interface PageHeroProps {
  tag: ReactNode
  tagIcon?: ReactNode
  title: ReactNode
  titleAccent?: ReactNode
  description?: ReactNode
  ariaLabel?: string
  className?: string
  tagClassName?: string
  titleClassName?: string
  descriptionClassName?: string
  accentClassName?: string
  accentTag?: 'em' | 'span'
  accentSeparator?: ReactNode
  children?: ReactNode
}

export const PageHero = ({
  tag,
  tagIcon,
  title,
  titleAccent,
  description,
  ariaLabel,
  className,
  tagClassName,
  titleClassName,
  descriptionClassName,
  accentClassName,
  accentTag = 'em',
  accentSeparator = ' ',
  children,
}: PageHeroProps) => {
  const Accent = accentTag

  return (
    <section
      className={cn(
        'bg-white px-6 pb-14 pt-24 text-center',
        className,
      )}
      aria-label={ariaLabel}
    >
      <div
        className={cn(
          'mb-6 inline-flex items-center gap-1.5 rounded-full bg-gray-100 px-3.5 py-1.5 text-[13px] font-semibold text-gray-700 ring-1 ring-gray-200/60',
          tagClassName,
        )}
      >
        {tagIcon}
        {tag}
      </div>

      <h1
        className={cn(
          'mx-auto mb-5 max-w-[720px] !text-4xl lg:!text-5xl !font-extrabold leading-[1.1] tracking-[-1.5px] text-navy text-balance',
          titleClassName,
        )}
      >
        {title}
        {titleAccent && (
          <>
            {accentSeparator}
            <Accent
              className={cn(
                accentTag === 'em' ? 'not-italic text-orange' : 'text-orange',
                accentClassName,
              )}
            >
              {titleAccent}
            </Accent>
          </>
        )}
      </h1>

      {description && (
        <p
          className={cn(
            'mx-auto max-w-[520px] text-[clamp(16px,2vw,19px)] text-muted text-pretty',
            descriptionClassName,
          )}
        >
          {description}
        </p>
      )}

      {children}
    </section>
  )
}
