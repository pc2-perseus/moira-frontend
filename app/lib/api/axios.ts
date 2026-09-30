import axios from 'axios'
import { apiConfig } from './config'
import { normalizeApiError } from './errors'

// The sole Axios instance for application and generated SDK requests.
export const apiAxios = axios.create({
  baseURL: apiConfig.baseURL,
  timeout: 10_000,
  headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
})

apiAxios.interceptors.request.use((request) => {
  // Future authentication belongs here once the backend defines its contract.
  return request
})

apiAxios.interceptors.response.use(
  (response) => response,
  (error: unknown) => Promise.reject(normalizeApiError(error)),
)
