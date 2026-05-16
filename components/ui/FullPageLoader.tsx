'use client'

interface FullPageLoaderProps {
  message?: string
  hint?: string
  variant?: 'floating' | 'inline' | 'fullscreen'
  className?: string
}

export const FullPageLoader = ({
  message = 'Loading your parcel…',
  hint,
  variant = 'floating',
  className = '',
}: FullPageLoaderProps) => {
  if (variant === 'fullscreen') {
    return (
      <div
        role="status"
        aria-live="polite"
        className={`fixed inset-0 z-[2000] flex items-center justify-center bg-navy/25 p-4 backdrop-blur-[2px] animate-[fadeIn_0.2s_ease-in-out] ${className}`}
      >
        <div className="flex w-full max-w-[340px] flex-col items-center gap-4 rounded-[12px] border border-border bg-white px-7 py-7 text-center shadow-[0_6px_20px_rgba(16,24,40,.08)] animate-[slideUp_0.3s_ease-out]">
          <div className="flex items-center gap-2" aria-hidden="true">
            <span className="h-3 w-3 animate-[loaderDot_1s_ease-in-out_infinite] rounded-full bg-orange [animation-delay:-0.32s]" />
            <span className="h-3 w-3 animate-[loaderDot_1s_ease-in-out_infinite] rounded-full bg-orange [animation-delay:-0.16s]" />
            <span className="h-3 w-3 animate-[loaderDot_1s_ease-in-out_infinite] rounded-full bg-orange" />
          </div>

          <div>
            <p className="text-sm font-extrabold text-navy">{message}</p>
            {hint && <p className="mt-1 text-xs text-muted">{hint}</p>}
          </div>
        </div>
      </div>
    )
  }

  const isFloating = variant === 'floating'

  const wrapperClass = isFloating
    ? 'fixed bottom-6 left-1/2 z-[2000] -translate-x-1/2 flex items-center gap-3 rounded-[12px] border border-border bg-white px-5 py-3 shadow-[0_6px_20px_rgba(16,24,40,.08)] animate-[fadeIn_0.2s_ease-in-out]'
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
