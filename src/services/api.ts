import axios from 'axios'
import { getValidAccessToken } from './keycloak'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 15000,
})

api.interceptors.request.use(async (config) => {
  const accessToken = await getValidAccessToken(30)
  if (accessToken) {
    config.headers.set('Authorization', `Bearer ${accessToken}`)
  }
  return config
})

export default api
