import { cn } from '@/shared/utils/cn'
import { HTMLAttributes, ReactNode, forwardRef } from 'react'

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'outline' | 'ghost'
  padding?: 'none' | 'sm' | 'md' | 'lg'
  hoverable?: boolean
  children: ReactNode
}

export const Card = forwardRef<HTMLDivElement, CardProps>(
  (
    {
      className,
      variant = 'default',
      padding = 'md',
      hoverable,
      children,
      ...props
    },
    ref
  ) => {
    return (
      <div
        ref={ref}
        className={cn(
          // Base
          'rounded-[10px] transition-all duration-200',

          // Variants
          variant === 'default' &&
            'border border-border bg-white',
          variant === 'outline' &&
            'border border-border bg-transparent',
          variant === 'ghost' && 'bg-bg',

          // Padding
          padding === 'none' && 'p-0',
          padding === 'sm' && 'p-4',
          padding === 'md' && 'p-6',
          padding === 'lg' && 'p-8',

          // Hover
          hoverable &&
            'group cursor-pointer hover:border-gray-300 hover:bg-gray-50',

          className
        )}
        {...props}
      >
        {children}
      </div>
    )
  }
)

Card.displayName = 'Card'
