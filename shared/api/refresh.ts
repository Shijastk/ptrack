import { env } from './env'
import { useAuthStore } from '@/shared/stores/authStore'
import { getDeviceId } from '@/shared/stores/deviceStore'
import { getTurnstileToken } from '@/shared/bootstrap/TurnstileGate'

let inFlight: Promise<boolean> | null = null

const refreshOnce = async (): Promise<boolean> => {
  try {
    const res = await fetch(`${env.apiBaseUrl()}/api/v1/auth/user/refresh`, {
      method: 'POST',
      credentials: 'include',
    })
    return res.ok
  } catch {
    return false
  }
}

const deviceLoginOnce = async (): Promise<boolean> => {
  const deviceId = getDeviceId()
  if (!deviceId) return false
  const attestationToken = await getTurnstileToken()
  if (!attestationToken) {
    console.error('[refresh] turnstile token unavailable — aborting device login')
    return false
  }
  try {
    const res = await fetch(
      `${env.apiBaseUrl()}/api/v1/auth/user/device/login`,
      {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          deviceId,
          origin: 'web',
          attestationToken,
        }),
      },
    )
    return res.ok
  } catch {
    return false
  }
}

const recover = async (): Promise<boolean> => {
  console.log('[refresh] attempting /auth/user/refresh')
  if (await refreshOnce()) {
    console.log('[refresh] refresh ok')
    return true
  }
  console.log('[refresh] refresh failed — falling back to device login')
  if (await deviceLoginOnce()) {
    console.log('[refresh] device login ok')
    return true
  }
  console.error('[refresh] both refresh and device login failed')
  const current = useAuthStore.getState().status
  if (current === 'authed' || current === 'guest') {
    useAuthStore.getState().setStatus('unauth')
  }
  return false
}

/**
 * Revive the session after a 401: first via /auth/user/refresh (uses the
 * HttpOnly refresh cookie), then by falling back to a fresh
 * /auth/user/device/login if the refresh cookie itself is dead. All
 * concurrent 401s share a single in-flight recovery promise. Returns true
 * if either path got the server to issue new cookies.
 */
export const tryRefresh = async (): Promise<boolean> => {
  if (!inFlight) {
    inFlight = recover().finally(() => {
      inFlight = null
    })
  }
  return inFlight
}


