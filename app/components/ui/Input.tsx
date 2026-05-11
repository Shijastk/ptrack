// components/ui/Input.tsx
import { cn } from '@/lib/utils'
import { InputHTMLAttributes, forwardRef } from 'react'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  variant?: 'default' | 'search'
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, variant = 'default', ...props }, ref) => {
    return (
      <input
        ref={ref}
        className={cn(
          // Base
          'w-full bg-white text-sm text-navy outline-none transition-all duration-200 placeholder:text-muted disabled:cursor-not-allowed disabled:opacity-55',

          // Default — full bordered field
          variant === 'default' &&
            'rounded-[10px] border border-border px-4 py-3 focus:border-orange focus:shadow-[0_0_0_3px_rgba(249,115,22,0.15)]',

          // Search — borderless field used inside pill/box containers
          variant === 'search' &&
            'border-0 bg-transparent px-4 py-2 focus:ring-0',

          className
        )}
        {...props}
      />
    )
  }
)

Input.displayName = 'Input'
