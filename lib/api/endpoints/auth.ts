import { apiClient } from '../client'
import type {
  DeviceLoginRequest,
  ImportAcceptResult,
  ImportDeclineResult,
  ImportToken,
  LoginSuccess,
  RequestEmailOtpInput,
  VerifyEmailOtpInput,
} from '../types/auth'

export const deviceLogin = (body: DeviceLoginRequest) =>
  apiClient.post<LoginSuccess>('/auth/user/device/login', body, {
    skipAuthRetry: true,
  })

export const requestEmailOtp = (body: RequestEmailOtpInput) =>
  apiClient.post<{ authId: string }>('/auth/user/email/login', {
    email: body.email,
    authId: null,
    otp: null,
    deviceId: body.deviceId ?? null,
  })

export const verifyEmailOtp = (body: VerifyEmailOtpInput) =>
  apiClient.post<LoginSuccess>('/auth/user/email/login', {
    email: body.email,
    authId: body.authId,
    otp: body.otp,
    deviceId: body.deviceId ?? null,
  })

export const logout = (fcmToken: string | null = null) =>
  apiClient.post<null>('/auth/user/logout', { fcmToken })

export const importAccept = (body: ImportToken) =>
  apiClient.post<ImportAcceptResult>('/auth/user/import/accept', body)

export const importDecline = (body: ImportToken) =>
  apiClient.post<ImportDeclineResult>('/auth/user/import/decline', body)
