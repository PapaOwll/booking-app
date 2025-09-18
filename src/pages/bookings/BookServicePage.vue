<template>
  <q-page class="q-pa-lg">
    <q-breadcrumbs class="q-mb-lg">
      <q-breadcrumbs-el label="خانه" icon="home" :to="'/'" />
      <q-breadcrumbs-el label="خدمات" icon="medical_services" :to="'/services'" />
      <q-breadcrumbs-el label="رزرو جدید" />
    </q-breadcrumbs>

    <div class="row q-gutter-lg">
      <div class="col-md-6">
        <q-card>
          <q-card-section>
            <div class="text-h5 text-primary q-mb-md">رزرو خدمت</div>

            <q-form @submit="submitBooking" class="q-gutter-md">
              <q-select
                v-model="form.service_id"
                :options="serviceOptions"
                option-label="name"
                option-value="id"
                label="انتخاب خدمت"
                outlined
                :rules="[required]"
              />

              <PersianDatePicker
                v-model="form.booking_date"
                label="تاریخ و ساعت رزرو"
                :include-time="true"
                :rules="[required, futureDateValidation]"
                :min-date="getCurrentJalaliDate()"
              />

              <q-input
                v-model="form.notes"
                label="یادداشت (اختیاری)"
                type="textarea"
                outlined
                rows="3"
              />

              <div class="q-mt-lg">
                <q-btn
                  type="submit"
                  color="primary"
                  size="lg"
                  class="full-width"
                  :loading="loading"
                >
                  {{ $t('bookings.bookService') }}
                </q-btn>
              </div>
            </q-form>
          </q-card-section>
        </q-card>
      </div>

      <div class="col-md-6">
        <q-card v-if="selectedService">
          <q-card-section>
            <div class="text-h6 text-primary">جزئیات خدمت</div>
            <q-separator class="q-my-md" />

            <div class="text-h6">{{ selectedService.name }}</div>
            <p class="text-body2 q-mt-sm">{{ selectedService.description }}</p>

            <q-list class="q-mt-md">
              <q-item>
                <q-item-section avatar>
                  <q-icon name="attach_money" color="green" />
                </q-item-section>
                <q-item-section>
                  <q-item-label>قیمت: {{ formatPrice(selectedService.price) }} تومان</q-item-label>
                </q-item-section>
              </q-item>

              <q-item>
                <q-item-section avatar>
                  <q-icon name="schedule" color="blue" />
                </q-item-section>
                <q-item-section>
                  <q-item-label>مدت زمان: {{ selectedService.duration_minutes }} دقیقه</q-item-label>
                </q-item-section>
              </q-item>
            </q-list>
          </q-card-section>
        </q-card>
      </div>
    </div>
  </q-page>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useServicesStore } from '@/stores/services'
import { useBookingsStore } from '@/stores/bookings'
import { required } from '@/utils/validation'
import { Notify } from 'quasar'
import type { BookingCreate } from '@/types'
import PersianDatePicker from '@/components/PersianDatePicker.vue'
import { getCurrentJalaliDate, isFuture } from '@/utils/date'

const route = useRoute()
const router = useRouter()
const servicesStore = useServicesStore()
const bookingsStore = useBookingsStore()

const loading = ref(false)
const form = ref<BookingCreate>({
  service_id: 0,
  booking_date: '',
  notes: ''
})

const serviceOptions = computed(() => servicesStore.getActiveServices())
const selectedService = computed(() =>
  servicesStore.getServiceById(form.value.service_id)
)

const formatPrice = (price: number): string => {
  return price.toLocaleString('fa-IR')
}

const futureDateValidation = (val: string) => {
  if (!val) return 'تاریخ الزامی است'
  if (!isFuture(val)) return 'تاریخ رزرو باید در آینده باشد'
  return true
}

const submitBooking = async () => {
  loading.value = true
  try {
    await bookingsStore.createBooking(form.value)
    Notify.create({
      type: 'positive',
      message: 'رزرو با موفقیت انجام شد',
      position: 'top'
    })
    router.push('/bookings')
  } catch (error: unknown) {
    const message = (error as { response?: { data?: { detail?: string } } })?.response?.data?.detail || 'خطا در انجام رزرو'
    Notify.create({
      type: 'negative',
      message,
      position: 'top'
    })
  } finally {
    loading.value = false
  }
}

onMounted(async () => {
  await servicesStore.fetchServices()

  // If service ID is provided in route, pre-select it
  const serviceId = route.params.id
  if (serviceId) {
    form.value.service_id = parseInt(serviceId as string)
  }
})
</script>