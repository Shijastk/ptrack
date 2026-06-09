import { apiClient } from '../client'
import type {
  DeviceLoginRequest,
  ImportAcceptResult,
  ImportDeclineResult,
  ImportToken,
  LoginSuccess,
} from '../types/auth'

export const deviceLogin = (body: DeviceLoginRequest) =>
  apiClient.post<LoginSuccess>('/auth/user/device/login', body, {
    skipAuthRetry: true,
  })

export const importAccept = (body: ImportToken) =>
  apiClient.post<ImportAcceptResult>('/auth/user/import/accept', body)

export const importDecline = (body: ImportToken) =>
  apiClient.post<ImportDeclineResult>('/auth/user/import/decline', body)
