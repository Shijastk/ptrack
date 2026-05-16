import { cn } from '@/shared/utils/cn'
import { ButtonHTMLAttributes, forwardRef } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  fullWidth?: boolean
  loading?: boolean
}

const Spinner = ({ className }: { className?: string }) => (
  <svg
    className={cn('h-4 w-4 animate-spin', className)}
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
    <circle
      cx="12"
      cy="12"
      r="10"
      stroke="currentColor"
      strokeWidth="3"
      strokeOpacity="0.25"
    />
    <path
      d="M22 12a10 10 0 0 0-10-10"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
    />
  </svg>
)

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = 'primary',
      size = 'md',
      fullWidth,
      loading = false,
      disabled,
      children,
      ...props
    },
    ref
  ) => {
    const isDisabled = disabled || loading
    return (
      <button
        ref={ref}
        disabled={isDisabled}
        aria-busy={loading || undefined}
        data-loading={loading ? 'true' : undefined}
        className={cn(
          // Base button
          'relative inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap border-0 font-semibold no-underline transition-all duration-200 select-none',
          // Press feedback (visible when actively clicked)
          'active:not-disabled:translate-y-px active:not-disabled:duration-75',
          // Focus ring
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange/40 focus-visible:ring-offset-1',
          // Disabled
          'disabled:cursor-not-allowed disabled:opacity-55 disabled:shadow-none disabled:transform-none',

          // Sizes
          size === 'sm' && 'rounded-[8px] px-4 py-2 text-sm',
          size === 'md' && 'rounded-[8px] px-5 py-2.5 text-sm',
          size === 'lg' && 'rounded-[10px] px-7 py-3.5 text-[15px]',

          // Variants
          variant === 'primary' &&
            'bg-orange text-white hover:not-disabled:bg-orange-dark active:not-disabled:bg-orange-dark',

          variant === 'ghost' &&
            'border border-border bg-white text-slate hover:not-disabled:bg-gray-100 hover:not-disabled:text-navy active:not-disabled:bg-gray-200',

          // Full width
          fullWidth && 'w-full',

          className
        )}
        {...props}
      >
        {loading && (
          <Spinner
            className={cn(
              size === 'lg' ? 'h-[18px] w-[18px]' : 'h-4 w-4',
              '-ml-0.5'
            )}
          />
        )}
        <span
          className={cn(
            'inline-flex items-center gap-2',
            loading && 'opacity-90'
          )}
        >
          {children}
        </span>
      </button>
    )
  }
)

Button.displayName = 'Button'
