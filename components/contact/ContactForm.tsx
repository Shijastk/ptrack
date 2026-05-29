'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/Button'
import { CheckIcon } from '@/components/ui/Icons'
import { cn } from '@/shared/utils/cn'

export const CONTACT_EMAIL = 'hello@curiousobjects.dev'

type Variant = 'light' | 'dark'

const isValidEmail = (value: string) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())

interface ContactFormProps {
  variant?: Variant
  /** Show the "Get in touch" heading above the fields. */
  heading?: string
  className?: string
}

export const ContactForm = ({
  variant = 'light',
  heading,
  className,
}: ContactFormProps) => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [sent, setSent] = useState(false)

  const dark = variant === 'dark'

  const inputClass = cn(
    'w-full rounded-[10px] border-[1.5px] px-3.5 py-2.5 text-sm outline-none transition-all duration-150',
    'focus:border-orange focus:shadow-[0_0_0_3px_rgba(249,115,22,0.14)]',
    dark
      ? 'border-[#1E293B] bg-[#0F1A2E] text-white placeholder:text-[#64748B]'
      : 'border-border bg-white text-navy placeholder:text-muted',
  )

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please fill in your name, email, and message.')
      return
    }
    if (!isValidEmail(email)) {
      setError('Please enter a valid email address.')
      return
    }
    setError(null)

    const subject = `Contact from ${name.trim()}`
    const body = `${message.trim()}\n\n— ${name.trim()} (${email.trim()})`
    const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`

    window.location.href = mailto
    setSent(true)
  }

  return (
    <div className={className}>
      {heading && (
        <h4
          className={cn(
            'mb-4 text-xs font-bold uppercase tracking-[0.8px]',
            dark ? 'text-white' : 'text-navy',
          )}
        >
          {heading}
        </h4>
      )}

      {sent ? (
        <div
          className={cn(
            'flex items-start gap-2.5 rounded-[10px] border-[1.5px] p-3.5 text-sm',
            dark
              ? 'border-orange/40 bg-orange/10 text-white'
              : 'border-orange/30 bg-orange-light text-navy',
          )}
        >
          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-orange text-white">
            <CheckIcon width={11} height={11} strokeWidth="3" />
          </span>
          <p className="leading-[1.6]">
            Thanks! Your email app should have opened with your message ready to
            send. If it didn&apos;t, just try again and we&apos;ll get your note.
          </p>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          noValidate
          className={cn('flex flex-col', dark ? 'gap-2.5' : 'gap-4')}
        >
          <Field label="Name" show={!dark}>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={dark ? 'Your name' : 'Jane Doe'}
              aria-label="Your name"
              className={inputClass}
            />
          </Field>
          <Field label="Email" show={!dark}>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={dark ? 'Your email' : 'jane@example.com'}
              aria-label="Your email"
              className={inputClass}
            />
          </Field>
          <Field label="Message" show={!dark}>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={dark ? 'How can we help?' : 'Tell us what’s on your mind…'}
              aria-label="Your message"
              rows={dark ? 3 : 5}
              className={cn(inputClass, 'resize-none')}
            />
          </Field>

          {error && (
            <p className="text-xs font-medium text-orange" role="alert">
              {error}
            </p>
          )}

          <Button
            type="submit"
            size={dark ? 'sm' : 'lg'}
            className={cn('w-full', dark ? 'mt-0.5' : 'mt-1')}
          >
            Send message
          </Button>
        </form>
      )}
    </div>
  )
}

const Field = ({
  label,
  show,
  children,
}: {
  label: string
  show: boolean
  children: React.ReactNode
}) => {
  if (!show) return <>{children}</>
  return (
    <label className="block">
      <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
        {label}
      </span>
      {children}
    </label>
  )
}
