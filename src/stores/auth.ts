import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import api from '@/utils/api'
import { ErrorHandler } from '@/utils/errorHandler'
import type { User, UserLogin, UserCreate, Token } from '@/types'
import type { AxiosError } from 'axios'

export const useAuthStore = defineStore('auth', () => {
  // State
  const user = ref<User | null>(null)
  const token = ref<string | null>(localStorage.getItem('token'))
  const loading = ref(false)

  // Getters
  const isAuthenticated = computed(() => !!token.value)
  const isAdmin = computed(() => user.value?.is_admin ?? false)

  // Actions
  const login = async (credentials: UserLogin): Promise<void> => {
    loading.value = true
    try {
      const response = await api.post<Token>('/auth/login', credentials)
      token.value = response.data.access_token
      localStorage.setItem('token', token.value)

      // Fetch user data
      await fetchUser()
      ErrorHandler.showSuccessNotification('با موفقیت وارد شدید', `خوش آمدید`)
    } catch (error) {
      ErrorHandler.showErrorNotification(error as AxiosError<unknown>, 'خطا در ورود به سیستم')
      throw error
    } finally {
      loading.value = false
    }
  }

  const register = async (userData: UserCreate): Promise<void> => {
    loading.value = true
    try {
      const response = await api.post<User>('/auth/register', userData)
      user.value = response.data

      // Auto login after registration
      await login({
        username: userData.username,
        password: userData.password
      })
    } catch (error) {
      throw error
    } finally {
      loading.value = false
    }
  }

  const fetchUser = async (): Promise<void> => {
    if (!token.value) return

    try {
      const response = await api.get<User>('/users/me')
      user.value = response.data
    } catch (error) {
      // If fetching user fails, logout
      logout()
      throw error
    }
  }

  const logout = (): void => {
    user.value = null
    token.value = null
    localStorage.removeItem('token')
  }

  const updateProfile = async (userData: Partial<User>): Promise<void> => {
    loading.value = true
    try {
      const response = await api.put<User>('/users/me', userData)
      user.value = response.data
    } catch (error) {
      throw error
    } finally {
      loading.value = false
    }
  }

  // Initialize auth state
  const initialize = async (): Promise<void> => {
    if (token.value) {
      try {
        await fetchUser()
      } catch {
        logout()
      }
    }
  }

  return {
    // State
    user,
    token,
    loading,

    // Getters
    isAuthenticated,
    isAdmin,

    // Actions
    login,
    register,
    logout,
    fetchUser,
    updateProfile,
    initialize
  }
})