'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

export const useComingSoonToast = () => {
  const [visible, setVisible] = useState(false)
  const timeoutRef = useRef<number | undefined>(undefined)

  const trigger = useCallback(() => {
    setVisible(true)
    if (timeoutRef.current) window.clearTimeout(timeoutRef.current)
    timeoutRef.current = window.setTimeout(() => setVisible(false), 1800)
  }, [])

  useEffect(() => {
    return () => {
      if (timeoutRef.current) window.clearTimeout(timeoutRef.current)
    }
  }, [])

  const ToastEl = visible ? (
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed bottom-6 left-1/2 z-[9999] -translate-x-1/2 whitespace-nowrap rounded-[10px] bg-navy px-5 py-3 text-[13.5px] font-bold text-white shadow-[0_12px_40px_rgba(0,0,0,.12)]"
    >
      Coming soon
    </div>
  ) : null

  return { trigger, ToastEl }
}
