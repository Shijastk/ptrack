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
          'active:not-disabled:translate-y-px active:not-disabled:scale-[0.98] active:not-disabled:duration-75',
          // Focus ring
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange/60 focus-visible:ring-offset-2',
          // Disabled
          'disabled:cursor-not-allowed disabled:opacity-55 disabled:shadow-none disabled:transform-none',

          // Sizes
          size === 'sm' && 'rounded-[10px] px-4 py-2 text-sm',
          size === 'md' && 'rounded-[10px] px-5 py-2.5 text-sm',
          size === 'lg' && 'rounded-[10px] px-7 py-3.5 text-[15px]',

          // Variants
          variant === 'primary' &&
            'bg-orange text-white hover:not-disabled:-translate-y-px hover:not-disabled:bg-orange-dark hover:not-disabled:shadow-[0_4px_12px_rgba(249,115,22,0.3)] active:not-disabled:bg-orange-dark active:not-disabled:shadow-[0_2px_6px_rgba(249,115,22,0.35)]',

          variant === 'ghost' &&
            'border border-border bg-transparent text-slate hover:not-disabled:border-orange hover:not-disabled:text-orange active:not-disabled:bg-orange-light',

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
