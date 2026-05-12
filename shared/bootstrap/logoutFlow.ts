import type { QueryClient } from '@tanstack/react-query'
import { logout as logoutApi } from '@/shared/api/endpoints/auth'
import { useAuthStore } from '@/shared/stores/authStore'

/**
 * Tear down the current session.
 *
 * 1. Calls POST /auth/user/logout (server clears HttpOnly cookies).
 * 2. Resets the auth store to `unauth` and drops any pending import.
 * 3. Clears the React Query cache so stale per-user data can't leak into the
 *    next session.
 *
 * `fcmToken` is required for mobile per cloude.md §2.6 so the server can
 * prune the push token. On web there is no FCM token, so null is fine.
 */
export const logoutFlow = async (
  queryClient: QueryClient,
  fcmToken: string | null = null,
): Promise<void> => {
  try {
    await logoutApi(fcmToken)
  } catch {
    /* even if the network call fails, drop local session state */
  }
  const { setStatus, setPendingImport } = useAuthStore.getState()
  setPendingImport(null)
  setStatus('unauth')
  queryClient.clear()
}
