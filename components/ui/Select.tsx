'use client'

import { cn } from '@/shared/utils/cn'
import { ChevronDownIcon } from '@/components/ui/Icons'
import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react'

export interface SelectOption {
  value: string
  label: string
}

interface SelectProps {
  value: string
  onChange: (value: string) => void
  options: SelectOption[]
  placeholder?: string
  className?: string
  menuClassName?: string
  'aria-label'?: string
}

export function Select({
  value,
  onChange,
  options,
  placeholder = 'Select…',
  className,
  menuClassName,
  'aria-label': ariaLabel,
}: SelectProps) {
  const [open, setOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState(-1)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const listRef = useRef<HTMLUListElement>(null)
  const listboxId = useId()

  const selectedIndex = useMemo(
    () => options.findIndex((o) => o.value === value),
    [options, value],
  )
  const selectedLabel = selectedIndex >= 0 ? options[selectedIndex].label : ''

  const close = useCallback(() => {
    setOpen(false)
    setActiveIndex(-1)
  }, [])

  const openMenu = useCallback(() => {
    setOpen(true)
    setActiveIndex(selectedIndex >= 0 ? selectedIndex : 0)
  }, [selectedIndex])

  useEffect(() => {
    if (!open) return
    const onDocClick = (e: MouseEvent) => {
      const target = e.target as Node
      if (
        triggerRef.current?.contains(target) ||
        listRef.current?.contains(target)
      )
        return
      close()
    }
    document.addEventListener('mousedown', onDocClick)
    return () => document.removeEventListener('mousedown', onDocClick)
  }, [open, close])

  useLayoutEffect(() => {
    if (!open || activeIndex < 0 || !listRef.current) return
    const node = listRef.current.children[activeIndex] as
      | HTMLElement
      | undefined
    node?.scrollIntoView({ block: 'nearest' })
  }, [open, activeIndex])

  const onTriggerKey = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp' || e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      if (!open) openMenu()
    } else if (e.key === 'Escape' && open) {
      e.preventDefault()
      close()
    }
  }

  const onListKey = (e: React.KeyboardEvent<HTMLUListElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActiveIndex((i) => (i + 1) % options.length)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActiveIndex((i) => (i <= 0 ? options.length - 1 : i - 1))
    } else if (e.key === 'Home') {
      e.preventDefault()
      setActiveIndex(0)
    } else if (e.key === 'End') {
      e.preventDefault()
      setActiveIndex(options.length - 1)
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      if (activeIndex >= 0) {
        onChange(options[activeIndex].value)
        close()
        triggerRef.current?.focus()
      }
    } else if (e.key === 'Escape' || e.key === 'Tab') {
      e.preventDefault()
      close()
      triggerRef.current?.focus()
    }
  }

  const handleSelect = (idx: number) => {
    onChange(options[idx].value)
    close()
    triggerRef.current?.focus()
  }

  return (
    <div className={cn('relative', className)}>
      <button
        ref={triggerRef}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listboxId}
        aria-label={ariaLabel}
        onClick={() => (open ? close() : openMenu())}
        onKeyDown={onTriggerKey}
        className={cn(
          'flex w-full cursor-pointer items-center justify-between gap-2 rounded-[10px] border-[1.5px] bg-white py-2.5 pl-3.5 pr-3 text-left text-sm font-medium text-navy outline-none transition-all duration-150 active:scale-[0.99]',
          open
            ? 'border-orange shadow-[0_0_0_3px_rgba(249,115,22,0.12)]'
            : 'border-border hover:border-slate/40 focus-visible:border-orange focus-visible:shadow-[0_0_0_3px_rgba(249,115,22,0.12)]',
        )}
      >
        <span className={cn('truncate', !selectedLabel && 'text-muted')}>
          {selectedLabel || placeholder}
        </span>
        <ChevronDownIcon
          width={14}
          height={14}
          strokeWidth="2.5"
          className={cn(
            'shrink-0 text-muted transition-transform duration-150',
            open && 'rotate-180',
          )}
        />
      </button>

      {open && (
        <ul
          ref={listRef}
          id={listboxId}
          role="listbox"
          tabIndex={-1}
          aria-label={ariaLabel}
          onKeyDown={onListKey}
          autoFocus
          className={cn(
            'absolute left-0 right-0 z-50 mt-1.5 max-h-64 overflow-auto rounded-xl border border-border bg-white py-1 shadow-[0_12px_40px_rgba(15,23,42,0.12)] outline-none animate-[fadeIn_0.12s_ease-out]',
            menuClassName,
          )}
        >
          {options.map((opt, idx) => {
            const selected = idx === selectedIndex
            const active = idx === activeIndex
            return (
              <li
                key={opt.value}
                role="option"
                aria-selected={selected}
                onMouseEnter={() => setActiveIndex(idx)}
                onMouseDown={(e) => {
                  e.preventDefault()
                  handleSelect(idx)
                }}
                className={cn(
                  'mx-1.5 cursor-pointer rounded-md px-4 py-2 text-left text-sm font-medium transition-colors',
                  selected
                    ? 'bg-orange text-white'
                    : active
                    ? 'bg-orange-light text-orange'
                    : 'text-navy',
                )}
              >
                {opt.label}
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
