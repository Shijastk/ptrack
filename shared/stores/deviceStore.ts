import { v4 as uuidv4 } from 'uuid'
import { safeLocalStorage } from '@/shared/utils/safeLocalStorage'

const DEVICE_ID_KEY = 'pcl_device_id'

let cached: string | null = null

/**
 * Returns the stable per-install device ID, creating + persisting one on
 * first call. Safe to call from server components — returns null on SSR.
 */
export const getDeviceId = (): string | null => {
  if (cached) return cached
  if (typeof window === 'undefined') return null
  const existing = safeLocalStorage.get(DEVICE_ID_KEY)
  if (existing && existing.length >= 8) {
    cached = existing
    return cached
  }
  const fresh = uuidv4()
  safeLocalStorage.set(DEVICE_ID_KEY, fresh)
  cached = fresh
  return cached
}
