'use client'

import { Turnstile, type TurnstileInstance } from '@marsidev/react-turnstile'
import { useEffect, useRef } from 'react'
import { env } from '@/shared/api/env'

type Resolver = (token: string | null) => void

let widgetInstance: TurnstileInstance | null = null
let pending: Resolver | null = null
let pendingTimeoutId: number | null = null
let queuedExecute = false
let executedOnce = false
let errorRetries = 0

const MAX_ERROR_RETRIES = 3

// Turnstile 300*/600* codes are generic, retryable challenge failures
// (vs 110*/105* which signal sitekey/domain misconfig and won't recover).
const isRetryableError = (code: unknown) => {
  const str = String(code)
  return str.startsWith('300') || str.startsWith('600')
}

const settle = (token: string | null) => {
  if (pendingTimeoutId !== null) {
    window.clearTimeout(pendingTimeoutId)
    pendingTimeoutId = null
  }
  if (!pending) return
  const resolver = pending
  pending = null
  resolver(token)
}

const runExecute = () => {
  if (!widgetInstance) {
    queuedExecute = true
    return
  }
  try {
    if (executedOnce) widgetInstance.reset()
    widgetInstance.execute()
    executedOnce = true
  } catch (err) {
    console.error('[turnstile] execute threw', err)
    settle(null)
  }
}

/**
 * Imperative API: request a fresh single-use Turnstile token.
 * The TurnstileGate widget must already be mounted (it lives in DeviceBootstrap).
 * If the widget hasn't loaded yet, the execute is queued and fires once the
 * widget's ref callback assigns the instance.
 * Resolves with null on failure / timeout so callers can degrade gracefully.
 */
export const getTurnstileToken = (timeoutMs = 15_000): Promise<string | null> =>
  new Promise<string | null>((resolve) => {
    if (pending) {
      const previous = pending
      pending = (token) => {
        previous(token)
        resolve(token)
      }
      return
    }
    pending = resolve
    errorRetries = 0
    console.log(
      '[turnstile] execute requested (widget ready=',
      widgetInstance !== null,
      ')',
    )
    runExecute()
    pendingTimeoutId = window.setTimeout(() => {
      if (pending === resolve) {
        console.error(
          '[turnstile] timeout (no token in',
          timeoutMs,
          'ms). Common causes: (1) hostname not in Cloudflare allowed list, (2) widget type is "Managed" but code forces invisible, (3) NEXT_PUBLIC_TURNSTILE_SITE_KEY mismatch, (4) script blocked by extension/CSP.',
        )
        settle(null)
      }
    }, timeoutMs)
  })

export const TurnstileGate = () => {
  const ref = useRef<TurnstileInstance | null>(null)

  useEffect(() => {
    return () => {
      if (widgetInstance === ref.current) widgetInstance = null
    }
  }, [])

  return (
    <div
      style={{
        position: 'fixed',
        left: '-9999px',
        top: 0,
      }}
    >
      <Turnstile
        ref={(instance) => {
          ref.current = instance ?? null
          const arrived = !widgetInstance && instance
          widgetInstance = instance ?? null
          if (arrived) {
            console.log('[turnstile] widget ready')
            if (queuedExecute) {
              queuedExecute = false
              console.log('[turnstile] draining queued execute')
              runExecute()
            }
          }
        }}
        siteKey={env.turnstileSiteKey()}
        options={{ size: 'invisible', execution: 'execute', retry: 'never' }}
        onLoadScript={() => {
          console.log('[turnstile] script loaded')
        }}
        onWidgetLoad={(id) => {
          console.log('[turnstile] widget rendered, id=', id)
        }}
        onUnsupported={() => {
          console.error('[turnstile] browser unsupported')
          settle(null)
        }}
        onSuccess={(token) => {
          console.log(
            '[turnstile] onSuccess token=',
            token ? `${token.slice(0, 12)}…` : 'EMPTY',
          )
          settle(token)
        }}
        onError={(err) => {
          if (pending && isRetryableError(err) && errorRetries < MAX_ERROR_RETRIES) {
            errorRetries += 1
            console.warn(
              `[turnstile] onError code= ${err} — retryable, attempt ${errorRetries}/${MAX_ERROR_RETRIES}`,
            )
            runExecute()
            return
          }
          console.error('[turnstile] onError code=', err, '— giving up')
          settle(null)
        }}
        onExpire={() => {
          console.warn('[turnstile] onExpire')
          settle(null)
        }}
      />
    </div>
  )
}
