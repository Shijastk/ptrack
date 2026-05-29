import type { User } from './user'

export type DeviceLoginRequest = {
  deviceId: string
  origin: 'web' | 'mobile'
  attestationToken: string
}

export type RequestEmailOtpInput = {
  email: string
  deviceId?: string | null
}

export type VerifyEmailOtpInput = {
  email: string
  authId: string
  otp: string
  deviceId?: string | null
}

export type PendingImport = {
  importToken: string
  summary: { parcels: number; aircargos: number }
}

export type LoginSuccess = {
  user: User
  userAccessToken: string
  userRefreshToken: string
  pendingImport?: PendingImport
}

export type ImportToken = { importToken: string }

export type ImportAcceptResult = {
  importedCounts: { parcels: number; aircargos: number; pushDevices: number }
}

export type ImportDeclineResult = {
  deletedCounts: { parcels: number; aircargos: number; pushDevices: number }
}
