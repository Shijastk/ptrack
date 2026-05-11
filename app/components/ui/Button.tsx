// components/ui/Button.tsx
import { cn } from '@/lib/utils'
import { ButtonHTMLAttributes, forwardRef } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  fullWidth?: boolean
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = 'primary',
      size = 'md',
      fullWidth,
      children,
      ...props
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        className={cn(
          // Base button
          'inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap border-0 font-semibold no-underline transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-55 disabled:shadow-none disabled:transform-none',

          // Sizes
          size === 'sm' && 'rounded-[10px] px-4 py-2 text-sm',
          size === 'md' && 'rounded-[10px] px-5 py-2.5 text-sm',
          size === 'lg' && 'rounded-[10px] px-7 py-3.5 text-[15px]',

          // Variants
          variant === 'primary' &&
            'bg-orange text-white hover:not-disabled:-translate-y-px hover:not-disabled:bg-orange-dark hover:not-disabled:shadow-[0_4px_12px_rgba(249,115,22,0.3)]',

          variant === 'ghost' &&
            'border border-border bg-transparent text-slate hover:not-disabled:border-orange hover:not-disabled:text-orange',

          // Full width
          fullWidth && 'w-full',

          className
        )}
        {...props}
      >
        {children}
      </button>
    )
  }
)

Button.displayName = 'Button'