export interface User {
  id: number
  mobile: string
  username: string
  first_name: string
  last_name: string
  is_active: boolean
  is_admin: boolean
  created_at: string
  updated_at?: string
}

export interface UserCreate {
  mobile: string
  username: string
  first_name: string
  last_name: string
  password: string
}

export interface UserLogin {
  mobile: string
  password: string
}

export interface Service {
  id: number
  name: string
  description?: string
  price: number
  duration_minutes: number
  max_capacity: number
  is_active: boolean
  created_at: string
  updated_at?: string
}

export interface ServiceCreate {
  name: string
  description?: string
  price: number
  duration_minutes: number
  max_capacity: number
}

export interface Booking {
  id: number
  user_id: number
  service_id: number
  booking_date: string
  end_date: string
  status: BookingStatus
  notes?: string
  created_at: string
  updated_at?: string
}

export interface BookingWithDetails extends Booking {
  user_mobile: string
  service_name: string
}

export interface BookingCreate {
  service_id: number
  booking_date: string
  notes?: string
}

export enum BookingStatus {
  PENDING = 'pending',
  CONFIRMED = 'confirmed',
  CANCELLED = 'cancelled',
  COMPLETED = 'completed'
}

export interface Token {
  access_token: string
  token_type: string
}

export interface ApiError {
  detail: string
  status_code?: number
}

export interface PaginatedResponse<T> {
  items: T[]
  total: number
  page: number
  size: number
  pages: number
}