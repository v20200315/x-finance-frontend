import { defineStore } from 'pinia'
import type { KeycloakTokenParsed } from 'keycloak-js'
import keycloak, {
  appUrl,
  getKeycloakAccessToken,
  initializeKeycloak,
} from '../services/keycloak'

export interface UserInfo {
  username?: string
  email?: string
  displayName?: string
  firstName?: string
  lastName?: string
}

interface AuthState {
  authenticated: boolean
  initializing: boolean
  initialized: boolean
  userInfo: UserInfo | null
  error: 'authenticationFailed' | 'sessionExpired' | null
}

function userInfoFromClaims(claims?: KeycloakTokenParsed): UserInfo | null {
  if (!claims) return null

  const firstName =
    typeof claims.given_name === 'string' ? claims.given_name : undefined
  const lastName =
    typeof claims.family_name === 'string' ? claims.family_name : undefined
  const claimName = typeof claims.name === 'string' ? claims.name : undefined
  const fullName = [firstName, lastName].filter(Boolean).join(' ')

  return {
    username:
      typeof claims.preferred_username === 'string'
        ? claims.preferred_username
        : undefined,
    email: typeof claims.email === 'string' ? claims.email : undefined,
    displayName: claimName || fullName || undefined,
    firstName,
    lastName,
  }
}

function redirectUri(path = '/dashboard'): string {
  const safePath = path.startsWith('/') && !path.startsWith('//') ? path : '/'
  return new URL(safePath, `${appUrl}/`).toString()
}

export const useAuthStore = defineStore('auth', {
  state: (): AuthState => ({
    authenticated: false,
    initializing: true,
    initialized: false,
    userInfo: null,
    error: null,
  }),

  actions: {
    syncAuthentication() {
      this.authenticated = Boolean(keycloak.authenticated)
      this.userInfo = this.authenticated
        ? userInfoFromClaims(keycloak.tokenParsed)
        : null
    },

    clearAuthentication() {
      this.authenticated = false
      this.userInfo = null
    },

    async initialize() {
      if (this.initialized) return this.authenticated

      this.initializing = true
      this.error = null

      keycloak.onAuthSuccess = () => this.syncAuthentication()
      keycloak.onAuthLogout = () => this.clearAuthentication()
      keycloak.onAuthError = () => {
        this.error = 'authenticationFailed'
      }
      keycloak.onAuthRefreshSuccess = () => this.syncAuthentication()
      keycloak.onAuthRefreshError = () => {
        this.clearAuthentication()
        this.error = 'sessionExpired'
      }
      keycloak.onTokenExpired = () => {
        void this.updateToken().catch(() => undefined)
      }

      try {
        await initializeKeycloak()
        this.syncAuthentication()
        this.initialized = true
        return this.authenticated
      } catch {
        this.clearAuthentication()
        this.error = 'authenticationFailed'
        return false
      } finally {
        this.initializing = false
      }
    },

    async login(path = '/dashboard') {
      this.error = null
      try {
        await keycloak.login({ redirectUri: redirectUri(path) })
      } catch {
        this.error = 'authenticationFailed'
      }
    },

    async logout() {
      this.clearAuthentication()
      this.error = null

      try {
        await keycloak.logout({ redirectUri: redirectUri('/') })
      } catch {
        this.error = 'authenticationFailed'
      }
    },

    async updateToken(minValidity = 30) {
      if (!keycloak.authenticated) return false

      try {
        const refreshed = await keycloak.updateToken(minValidity)
        this.syncAuthentication()
        return refreshed
      } catch {
        keycloak.clearToken()
        this.clearAuthentication()
        this.error = 'sessionExpired'
        throw new Error('Unable to refresh the Keycloak access token')
      }
    },

    async getAccessToken() {
      if (!this.authenticated) return undefined
      await this.updateToken()
      return getKeycloakAccessToken()
    },
  },
})
