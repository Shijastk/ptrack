'use client'

import { cn } from '@/shared/utils/cn'
import { ReactNode, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { CloseIcon } from '@/components/ui/Icons'

interface ModalProps {
  open: boolean
  onClose: () => void
  title?: string
  children: ReactNode
  size?: 'sm' | 'md' | 'lg'
  className?: string
  closeOnBackdrop?: boolean
}

export const Modal = ({
  open,
  onClose,
  title,
  children,
  size = 'md',
  className,
  closeOnBackdrop = true,
}: ModalProps) => {
  useEffect(() => {
    if (!open) return

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }

    document.addEventListener('keydown', onKey)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [open, onClose])

  if (!open) return null
  if (typeof window === 'undefined') return null

  return createPortal(
    <div
      className="fixed inset-0 z-[1000] flex items-center justify-center bg-gray-900/40 p-4 animate-[fadeIn_0.2s_ease-in-out]"
      onClick={() => closeOnBackdrop && onClose()}
      role="dialog"
      aria-modal="true"
      aria-labelledby={title ? 'modal-title' : undefined}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={cn(
          'relative w-full rounded-[12px] bg-white shadow-lg animate-[slideUp_0.3s_ease-out]',
          size === 'sm' && 'max-w-md',
          size === 'md' && 'max-w-xl',
          size === 'lg' && 'max-w-3xl',
          className
        )}
      >
        {title && (
          <div className="flex items-center justify-between border-b border-border px-6 py-4">
            <h3
              id="modal-title"
              className="text-lg font-bold text-navy"
            >
              {title}
            </h3>
            <button
              onClick={onClose}
              aria-label="Close"
              className="flex h-8 w-8 items-center justify-center rounded-full text-muted transition-all duration-150 hover:bg-bg hover:text-navy active:scale-90 active:bg-border"
            >
              <CloseIcon width={18} height={18} strokeWidth="2.5" />
            </button>
          </div>
        )}

        <div className="px-6 py-5">{children}</div>
      </div>
    </div>,
    document.body
  )
}
