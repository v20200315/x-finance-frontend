import axios from 'axios'
import { defineStore } from 'pinia'
import { getCurrentUser, type CurrentUser } from '../services/user'

export type UserProfileError =
  'unauthorized' | 'forbidden' | 'network' | 'unknown'

interface UserState {
  profile: CurrentUser | null
  loading: boolean
  error: UserProfileError | null
}

function classifyError(error: unknown): UserProfileError {
  if (!axios.isAxiosError(error)) return 'unknown'
  if (!error.response) return 'network'
  if (error.response.status === 401) return 'unauthorized'
  if (error.response.status === 403) return 'forbidden'
  return 'unknown'
}

export const useUserStore = defineStore('user', {
  state: (): UserState => ({
    profile: null,
    loading: false,
    error: null,
  }),

  actions: {
    async fetchCurrentUser() {
      this.loading = true
      this.error = null
      this.profile = null

      try {
        this.profile = await getCurrentUser()
      } catch (error) {
        this.error = classifyError(error)
      } finally {
        this.loading = false
      }
    },

    clearProfile() {
      this.profile = null
      this.loading = false
      this.error = null
    },
  },
})
