import { defineStore } from 'pinia'
import { ref } from 'vue'
import api from '@/utils/api'
import type { Booking, BookingWithDetails, BookingCreate, BookingStatus } from '@/types'

export const useBookingsStore = defineStore('bookings', () => {
  // State
  const bookings = ref<BookingWithDetails[]>([])
  const loading = ref(false)

  // Actions
  const fetchBookings = async (statusFilter?: BookingStatus): Promise<void> => {
    loading.value = true
    try {
      const params = statusFilter ? { status_filter: statusFilter } : {}
      const response = await api.get<BookingWithDetails[]>('/bookings/', { params })
      bookings.value = response.data
    } catch (error) {
      throw error
    } finally {
      loading.value = false
    }
  }

  const getBooking = async (id: number): Promise<Booking> => {
    const response = await api.get<Booking>(`/bookings/${id}`)
    return response.data
  }

  const createBooking = async (bookingData: BookingCreate): Promise<Booking> => {
    const response = await api.post<Booking>('/bookings/', bookingData)
    // Refresh bookings list to get updated data with details
    await fetchBookings()
    return response.data
  }

  const updateBooking = async (id: number, bookingData: Partial<BookingCreate>): Promise<Booking> => {
    const response = await api.put<Booking>(`/bookings/${id}`, bookingData)
    // Refresh bookings list
    await fetchBookings()
    return response.data
  }

  const cancelBooking = async (id: number): Promise<void> => {
    await api.delete(`/bookings/${id}`)
    // Remove from local state or refresh
    bookings.value = bookings.value.filter(b => b.id !== id)
  }

  const getBookingById = (id: number): BookingWithDetails | undefined => {
    return bookings.value.find(b => b.id === id)
  }

  const getUserBookings = (): BookingWithDetails[] => {
    return bookings.value
  }

  const getBookingsByStatus = (status: BookingStatus): BookingWithDetails[] => {
    return bookings.value.filter(b => b.status === status)
  }

  const getTodayBookings = (): BookingWithDetails[] => {
    const today = new Date().toISOString().split('T')[0]
    return bookings.value.filter(b => b.booking_date.startsWith(today))
  }

  const getUpcomingBookings = (): BookingWithDetails[] => {
    const now = new Date().toISOString()
    return bookings.value.filter(b =>
      b.booking_date > now &&
      (b.status === 'pending' || b.status === 'confirmed')
    )
  }

  return {
    // State
    bookings,
    loading,

    // Actions
    fetchBookings,
    getBooking,
    createBooking,
    updateBooking,
    cancelBooking,
    getBookingById,
    getUserBookings,
    getBookingsByStatus,
    getTodayBookings,
    getUpcomingBookings
  }
})