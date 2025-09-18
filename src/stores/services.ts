import { defineStore } from 'pinia'
import { ref } from 'vue'
import api from '@/utils/api'
import type { Service, ServiceCreate } from '@/types'

export const useServicesStore = defineStore('services', () => {
  // State
  const services = ref<Service[]>([])
  const loading = ref(false)

  // Actions
  const fetchServices = async (activeOnly: boolean = true): Promise<void> => {
    loading.value = true
    try {
      const response = await api.get<Service[]>('/services/', {
        params: { active_only: activeOnly }
      })
      services.value = response.data
    } catch (error) {
      throw error
    } finally {
      loading.value = false
    }
  }

  const getService = async (id: number): Promise<Service> => {
    const response = await api.get<Service>(`/services/${id}`)
    return response.data
  }

  const createService = async (serviceData: ServiceCreate): Promise<Service> => {
    const response = await api.post<Service>('/services/', serviceData)
    services.value.push(response.data)
    return response.data
  }

  const updateService = async (id: number, serviceData: Partial<ServiceCreate>): Promise<Service> => {
    const response = await api.put<Service>(`/services/${id}`, serviceData)
    const index = services.value.findIndex(s => s.id === id)
    if (index !== -1) {
      services.value[index] = response.data
    }
    return response.data
  }

  const deleteService = async (id: number): Promise<void> => {
    await api.delete(`/services/${id}`)
    services.value = services.value.filter(s => s.id !== id)
  }

  const getServiceById = (id: number): Service | undefined => {
    return services.value.find(s => s.id === id)
  }

  const getActiveServices = (): Service[] => {
    return services.value.filter(s => s.is_active)
  }

  return {
    // State
    services,
    loading,

    // Actions
    fetchServices,
    getService,
    createService,
    updateService,
    deleteService,
    getServiceById,
    getActiveServices
  }
})