export type SuccessEnvelope<T> = {
  statusCode: number
  success: true
  code: string
  message: string
  data: T
}

export type ApiErrorDetail = {
  path: string
  message: string
  code: string
}

export type ErrorEnvelope = {
  success: false
  code: string
  message: string
  errors?: ApiErrorDetail[]
}
