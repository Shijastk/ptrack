export type User = {
  userId: string
  email: string | null
  phone: string | null
  deviceIds: string[]
  name: string | null
  avatar: string | null
  emailVerified: boolean
  phoneVerified: boolean
  active: boolean
  origin?: string
  createdAt?: string
  updatedAt?: string
}
