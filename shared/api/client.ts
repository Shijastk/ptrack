import { env } from './env'
import { ApiError } from './errors'
import type { ErrorEnvelope, SuccessEnvelope } from './types/envelope'
import { tryRefresh } from './refresh'

type Method = 'GET' | 'POST' | 'PATCH' | 'PUT' | 'DELETE'

type RequestOptions = {
  method?: Method
  body?: unknown
  query?: Record<string, string | number | boolean | undefined | null>
  /**
   * If true, a 401 response will not attempt the refresh-then-retry dance.
   * Use this for /auth/user/refresh itself to avoid recursion.
   */
  skipAuthRetry?: boolean
  signal?: AbortSignal
}

const buildUrl = (path: string, query?: RequestOptions['query']) => {
  const base = env.apiBaseUrl()
  const url = new URL(`${base}/api/v1${path}`)
  if (query) {
    for (const [k, v] of Object.entries(query)) {
      if (v === undefined || v === null) continue
      url.searchParams.set(k, String(v))
    }
  }
  return url.toString()
}

const parseJson = async (res: Response): Promise<unknown> => {
  const text = await res.text()
  if (!text) return null
  try {
    return JSON.parse(text)
  } catch {
    return null
  }
}

const toApiError = (body: unknown, status: number): ApiError => {
  const env = (body ?? {}) as Partial<ErrorEnvelope>
  return new ApiError({
    code: env.code ?? 'INTERNAL_ERROR',
    message: env.message ?? `Request failed with status ${status}`,
    status,
    errors: env.errors,
  })
}

const doFetch = async (path: string, opts: RequestOptions): Promise<Response> => {
  const init: RequestInit = {
    method: opts.method ?? 'GET',
    credentials: 'include',
    headers:
      opts.body !== undefined
        ? { 'Content-Type': 'application/json' }
        : undefined,
    body: opts.body !== undefined ? JSON.stringify(opts.body) : undefined,
    signal: opts.signal,
  }
  try {
    return await fetch(buildUrl(path, opts.query), init)
  } catch (err) {
    if (err instanceof DOMException && err.name === 'AbortError') throw err
    throw new ApiError({
      code: 'NETWORK_ERROR',
      message: 'Network request failed',
      status: 0,
    })
  }
}

const request = async <T>(path: string, opts: RequestOptions = {}): Promise<T> => {
  let res = await doFetch(path, opts)

  if (res.status === 401 && !opts.skipAuthRetry) {
    const refreshed = await tryRefresh()
    if (refreshed) {
      res = await doFetch(path, opts)
    }
  }

  const body = await parseJson(res)

  if (!res.ok) {
    throw toApiError(body, res.status)
  }

  const envelope = body as SuccessEnvelope<T> | null
  // Envelope always wraps; data may be `null` for void-returning endpoints.
  return (envelope?.data ?? (null as unknown as T)) as T
}

export const apiClient = {
  get: <T>(path: string, opts?: Omit<RequestOptions, 'method' | 'body'>) =>
    request<T>(path, { ...opts, method: 'GET' }),
  post: <T>(
    path: string,
    body?: unknown,
    opts?: Omit<RequestOptions, 'method' | 'body'>,
  ) => request<T>(path, { ...opts, method: 'POST', body }),
  patch: <T>(
    path: string,
    body?: unknown,
    opts?: Omit<RequestOptions, 'method' | 'body'>,
  ) => request<T>(path, { ...opts, method: 'PATCH', body }),
  delete: <T>(path: string, opts?: Omit<RequestOptions, 'method' | 'body'>) =>
    request<T>(path, { ...opts, method: 'DELETE' }),
}
