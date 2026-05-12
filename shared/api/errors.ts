import type { ApiErrorDetail } from './types/envelope'

export type ApiErrorCode =
  | 'VALIDATION_ERROR'
  | 'BAD_REQUEST'
  | 'UNAUTHORIZED'
  | 'FORBIDDEN'
  | 'NOT_FOUND'
  | 'RESOURCE_CONFLICT'
  | 'PAYMENT_PAST_DUE'
  | 'PARCEL_LIMIT_ACTIVE_EXCEEDED'
  | 'PARCEL_LIMIT_MONTHLY_EXCEEDED'
  | 'INTERNAL_ERROR'
  | 'NETWORK_ERROR'
  | (string & {})

export class ApiError extends Error {
  readonly code: ApiErrorCode
  readonly status: number
  readonly errors?: ApiErrorDetail[]

  constructor(args: {
    code: ApiErrorCode
    message: string
    status: number
    errors?: ApiErrorDetail[]
  }) {
    super(args.message)
    this.name = 'ApiError'
    this.code = args.code
    this.status = args.status
    this.errors = args.errors
  }
}

export const isApiError = (err: unknown): err is ApiError =>
  err instanceof ApiError

export const isApiErrorCode = (
  err: unknown,
  code: ApiErrorCode,
): err is ApiError => isApiError(err) && err.code === code
