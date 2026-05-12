import type { QueryClient } from '@tanstack/react-query'
import { deviceLogin } from '@/shared/api/endpoints/auth'
import { getProfile } from '@/shared/api/endpoints/users'
import { isApiError } from '@/shared/api/errors'
import {
  useAuthStore,
  waitForAuthReady,
  type AuthStatus,
} from '@/shared/stores/authStore'
import { getDeviceId } from '@/shared/stores/deviceStore'
import { queryKeys } from '@/shared/query/keys'

let inFlight: Promise<AuthStatus> | null = null

const performBootstrap = async (
  queryClient: QueryClient,
): Promise<AuthStatus> => {
  const { setStatus, setPendingImport } = useAuthStore.getState()
  setStatus('booting')
  console.log('[bootstrap] performBootstrap: begin')

  // Step 1: existing session?
  try {
    const user = await queryClient.fetchQuery({
      queryKey: queryKeys.users.profile(),
      queryFn: getProfile,
      staleTime: 30_000,
    })
    const next: AuthStatus = user.email ? 'authed' : 'guest'
    console.log('[bootstrap] profile probe ok, status=', next)
    setStatus(next)
    return next
  } catch (err) {
    if (!isApiError(err) || err.code !== 'UNAUTHORIZED') {
      console.error('[bootstrap] profile probe failed (non-401), giving up', err)
      setStatus('unauth')
      return 'unauth'
    }
    console.log('[bootstrap] profile probe failed (401), trying device login')
  }

  // Step 2: anonymous device login.
  const deviceId = getDeviceId()
  console.log(
    '[bootstrap] deviceId =',
    deviceId ? `${deviceId.slice(0, 8)}…` : 'NULL',
  )
  if (!deviceId) {
    console.error('[bootstrap] no deviceId (SSR or storage unavailable)')
    setStatus('unauth')
    return 'unauth'
  }

  // Turnstile temporarily bypassed — backend is in monitor-only mode and
  // accepts a stub attestationToken. Re-enable by restoring getTurnstileToken.
  const attestationToken = 'mock-attestation-token'
  console.log('[bootstrap] turnstile bypassed — sending stub attestation token')

  try {
    console.log('[bootstrap] deviceLogin: sending', {
      deviceId: `${deviceId.slice(0, 8)}…`,
      origin: 'mobile',
    })
    const result = await deviceLogin({
      deviceId,
      origin: 'mobile',
      attestationToken,
    })
    console.log('[bootstrap] deviceLogin: ok, user=', result.user.userId)
    queryClient.setQueryData(queryKeys.users.profile(), result.user)
    if (result.pendingImport) setPendingImport(result.pendingImport)
    const next: AuthStatus = result.user.email ? 'authed' : 'guest'
    setStatus(next)
    return next
  } catch (err) {
    console.error('[bootstrap] deviceLogin: failed', err)
    setStatus('unauth')
    return 'unauth'
  }
}

/**
 * Idempotent: starts or joins the in-flight bootstrap. Concurrent callers share
 * the same Promise and resolve once the auth store leaves `booting`.
 */
export const ensureSession = async (
  queryClient: QueryClient,
): Promise<AuthStatus> => {
  const status = useAuthStore.getState().status
  console.log('[bootstrap] ensureSession called, status=', status)
  if (inFlight) return inFlight
  if (status === 'authed' || status === 'guest') return status
  if (status === 'booting') return waitForAuthReady()

  // status === 'unauth' → retry
  inFlight = performBootstrap(queryClient).finally(() => {
    inFlight = null
  })
  return inFlight
}

/**
 * For the initial app mount: runs bootstrap exactly once.
 */
export const startInitialBootstrap = (queryClient: QueryClient): void => {
  if (inFlight) return
  inFlight = performBootstrap(queryClient).finally(() => {
    inFlight = null
  })
}
