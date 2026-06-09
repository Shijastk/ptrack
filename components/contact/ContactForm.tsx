'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/Button'
import { CheckIcon } from '@/components/ui/Icons'
import { cn } from '@/lib/utils/cn'

// FormSend.co form backend, used in anonymous-by-email mode: a POST to
// handleSubmission with an `_email` field routes the submission to that inbox
// (and the FormSend dashboard). The first submission creates the inbox.
const FORMSEND_ENDPOINT = 'https://formsend.co/functions/handleSubmission'
export const CONTACT_EMAIL = 'analytics@curiousobjects.dev'

type Variant = 'light' | 'dark'
type Status = 'idle' | 'submitting' | 'success' | 'error'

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
  // Honeypot: real users never see or fill this; bots that do get filtered.
  const [company, setCompany] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [status, setStatus] = useState<Status>('idle')

  const dark = variant === 'dark'
  const submitting = status === 'submitting'

  const inputClass = cn(
    'w-full rounded-[10px] border-[1.5px] px-3.5 py-2.5 text-sm outline-none transition-all duration-150',
    'focus:border-orange focus:shadow-[0_0_0_3px_rgba(249,115,22,0.14)]',
    dark
      ? 'border-[#1E293B] bg-[#0F1A2E] text-white placeholder:text-[#64748B]'
      : 'border-border bg-white text-navy placeholder:text-muted',
  )

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (submitting) return

    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please fill in your name, email, and message.')
      return
    }
    if (!isValidEmail(email)) {
      setError('Please enter a valid email address.')
      return
    }
    setError(null)
    setStatus('submitting')

    try {
      const data = new FormData()
      data.append('name', name.trim())
      data.append('email', email.trim())
      data.append('message', message.trim())
      data.append('_email', CONTACT_EMAIL)
      data.append('_subject', `Parceler contact from ${name.trim()}`)
      data.append('_honeypot', company)

      const res = await fetch(FORMSEND_ENDPOINT, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      })

      if (!res.ok) throw new Error(`Request failed (${res.status})`)

      setStatus('success')
      setName('')
      setEmail('')
      setMessage('')
      setCompany('')
    } catch {
      setStatus('error')
      setError(
        'Something went wrong sending your message. Please try again or email us directly.',
      )
    }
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

      {status === 'success' ? (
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
            Thanks! Your message is on its way and we&apos;ll get back to you at
            the email you provided.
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
              autoComplete="name"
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
              autoComplete="email"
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

          {/* Honeypot — hidden from real users, a trap for bots. */}
          <input
            type="text"
            name="_honeypot"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="hidden"
          />

          {error && (
            <p className="text-xs font-medium text-orange" role="alert">
              {error}
            </p>
          )}

          <Button
            type="submit"
            size={dark ? 'sm' : 'lg'}
            loading={submitting}
            className={cn('w-full', dark ? 'mt-0.5' : 'mt-1')}
          >
            {submitting ? 'Sending…' : 'Send message'}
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
