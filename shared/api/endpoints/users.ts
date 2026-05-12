import { apiClient } from '../client'
import type { User } from '../types/user'

export const getProfile = () =>
  apiClient.get<{ user: User }>('/users/profile').then((r) => r.user)

export const deleteAccount = () => apiClient.delete<null>('/users/profile')
