'use client'

interface FullPageLoaderProps {
  message?: string
  hint?: string
  variant?: 'floating' | 'inline'
  className?: string
}

export const FullPageLoader = ({
  message = 'Loading your parcel…',
  hint,
  variant = 'floating',
  className = '',
}: FullPageLoaderProps) => {
  const isFloating = variant === 'floating'

  const wrapperClass = isFloating
    ? 'fixed bottom-6 left-1/2 z-[2000] -translate-x-1/2 flex items-center gap-3 rounded-2xl border border-border bg-white px-5 py-3 shadow-[0_12px_40px_rgba(0,0,0,.12)] animate-[fadeIn_0.2s_ease-in-out]'
    : 'flex flex-col items-center justify-center gap-4 py-10'

  return (
    <div
      role="status"
      aria-live="polite"
      className={`${wrapperClass} ${className}`}
    >
      <div className="flex items-center gap-1.5" aria-hidden="true">
        <span className="h-2.5 w-2.5 animate-[loaderDot_1s_ease-in-out_infinite] rounded-full bg-orange [animation-delay:-0.32s]" />
        <span className="h-2.5 w-2.5 animate-[loaderDot_1s_ease-in-out_infinite] rounded-full bg-orange [animation-delay:-0.16s]" />
        <span className="h-2.5 w-2.5 animate-[loaderDot_1s_ease-in-out_infinite] rounded-full bg-orange" />
      </div>

      <div className={isFloating ? 'text-left' : 'px-6 text-center'}>
        <p className="text-sm font-extrabold text-navy">{message}</p>
        {hint && <p className="mt-0.5 text-xs text-muted">{hint}</p>}
      </div>
    </div>
  )
}
