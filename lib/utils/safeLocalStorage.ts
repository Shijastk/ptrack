const hasWindow = () => typeof window !== 'undefined'

export const safeLocalStorage = {
  get(key: string): string | null {
    if (!hasWindow()) return null
    try {
      return window.localStorage.getItem(key)
    } catch {
      return null
    }
  },
  set(key: string, value: string): void {
    if (!hasWindow()) return
    try {
      window.localStorage.setItem(key, value)
    } catch {
      /* quota / private mode — swallow */
    }
  },
  remove(key: string): void {
    if (!hasWindow()) return
    try {
      window.localStorage.removeItem(key)
    } catch {
      /* swallow */
    }
  },
}
