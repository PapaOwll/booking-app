import axios, { type AxiosResponse, type AxiosError } from 'axios'
import { useAuthStore } from '@/stores/auth'
import { ErrorHandler, type ApiErrorResponse } from './errorHandler'

// Create axios instance
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api',
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json'
  }
})

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const authStore = useAuthStore()
    if (authStore.token) {
      config.headers.Authorization = `Bearer ${authStore.token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Response interceptor for error handling
api.interceptors.response.use(
  (response: AxiosResponse) => {
    return response
  },
  (error: AxiosError<ApiErrorResponse>) => {
    const authStore = useAuthStore()

    if (error.response?.status === 401) {
      // Unauthorized - clear auth and redirect to login
      authStore.logout()
      ErrorHandler.showErrorNotification(error, 'جلسه کاری شما منقضی شده است. لطفا مجددا وارد شوید.')

      // Navigate to login page if we're not already there
      if (window.location.pathname !== '/auth/login') {
        window.location.href = '/auth/login'
      }
    } else if (error.response && error.response.status >= 500) {
      // Only show generic server error notification for 5xx errors
      // Other errors should be handled by components
      ErrorHandler.showErrorNotification(error)
    }

    return Promise.reject(error)
  }
)

export default api
