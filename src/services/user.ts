import api from './api'

export interface CurrentUser {
  userId: string
  username: string | null
  email: string | null
  issuer: string | null
}

export async function getCurrentUser(): Promise<CurrentUser> {
  const response = await api.get<CurrentUser>('/users/me')
  return response.data
}
