import { create } from 'zustand'
import type { PendingImport } from '@/shared/api/types/auth'

export type AuthStatus = 'booting' | 'guest' | 'authed' | 'unauth'

type AuthState = {
  status: AuthStatus
  pendingImport: PendingImport | null
  setStatus: (status: AuthStatus) => void
  setPendingImport: (p: PendingImport | null) => void
  clearPendingImport: () => void
}

export const useAuthStore = create<AuthState>((set) => ({
  status: 'booting',
  pendingImport: null,
  setStatus: (status) => set({ status }),
  setPendingImport: (pendingImport) => set({ pendingImport }),
  clearPendingImport: () => set({ pendingImport: null }),
}))

/**
 * Wait until auth bootstrap leaves the `booting` state.
 * Resolves with the resulting status. Useful from non-React orchestrators.
 */
export const waitForAuthReady = (): Promise<AuthStatus> => {
  const current = useAuthStore.getState().status
  if (current !== 'booting') return Promise.resolve(current)
  return new Promise((resolve) => {
    const unsubscribe = useAuthStore.subscribe((state) => {
      if (state.status !== 'booting') {
        unsubscribe()
        resolve(state.status)
      }
    })
  })
}
