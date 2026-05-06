import axios from 'axios'

export default defineNuxtPlugin((nuxtApp) => {
  const config = useRuntimeConfig()
  const { token } = useUser()

  const api = axios.create({
    baseURL: config.public.apiBase,
    headers: {
      'Content-Type': 'application/json'
    }
  })

  // Request interceptor for tokens
  api.interceptors.request.use((config) => {
    if (token.value) {
      config.headers.Authorization = `Bearer ${token.value}`
    }
    return config
  })

  // Response interceptor for refreshes
  api.interceptors.response.use(
    (response) => response.data,
    async (error) => {
      const originalRequest = error.config
      if (error.response?.status === 401 && !originalRequest._retry) {
        // Handle token refresh here if needed
      }
      return Promise.reject(error)
    }
  )

  return {
    provide: {
      api: api
    }
  }
})
