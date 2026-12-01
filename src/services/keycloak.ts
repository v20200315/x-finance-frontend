import Keycloak from 'keycloak-js'

function requiredEnv(name: keyof ImportMetaEnv): string {
  const value = import.meta.env[name]
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`)
  }
  return value
}

export const appUrl = requiredEnv('VITE_APP_URL').replace(/\/+$/, '')

const keycloak = new Keycloak({
  url: requiredEnv('VITE_KEYCLOAK_URL'),
  realm: requiredEnv('VITE_KEYCLOAK_REALM'),
  clientId: requiredEnv('VITE_KEYCLOAK_CLIENT_ID'),
})

let initialization: Promise<boolean> | undefined

export function initializeKeycloak(): Promise<boolean> {
  initialization ??= keycloak.init({
    onLoad: 'check-sso',
    pkceMethod: 'S256',
  })

  return initialization
}

export function getKeycloakAccessToken(): string | undefined {
  return keycloak.token
}

export async function getValidAccessToken(
  minValidity = 30,
): Promise<string | undefined> {
  if (!keycloak.authenticated) return undefined

  await keycloak.updateToken(minValidity)
  return getKeycloakAccessToken()
}

export default keycloak
