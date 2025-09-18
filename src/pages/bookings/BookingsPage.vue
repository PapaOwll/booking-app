<template>
  <q-page class="q-pa-lg">
    <div class="row items-center justify-between q-mb-lg">
      <div>
        <h1 class="text-h4 text-primary q-mb-sm">{{ $t('bookings.title') }}</h1>
        <p class="text-subtitle1 text-grey-7">مدیریت رزروهای شما</p>
      </div>

      <q-btn
        color="primary"
        icon="add"
        :label="$t('bookings.newBooking')"
        @click="$router.push('/services')"
      />
    </div>

    <div v-if="loading" class="text-center q-pa-xl">
      <q-spinner size="50px" color="primary" />
      <div class="q-mt-md">{{ $t('common.loading') }}</div>
    </div>

    <div v-else-if="bookings.length === 0" class="text-center q-pa-xl">
      <q-icon name="event_busy" size="64px" class="text-grey-4 q-mb-md" />
      <div class="text-h6 text-grey-6">{{ $t('bookings.noBookings') }}</div>
      <q-btn
        class="q-mt-md"
        color="primary"
        outline
        @click="$router.push('/services')"
      >
        رزرو جدید
      </q-btn>
    </div>

    <div v-else class="q-gutter-md">
      <q-card
        v-for="booking in bookings"
        :key="booking.id"
        class="booking-card"
      >
        <q-card-section>
          <div class="row items-start justify-between">
            <div class="col">
              <div class="text-h6 text-primary">{{ booking.service_name }}</div>
              <div class="text-subtitle2 text-grey-7 q-mt-xs">
                {{ formatDateTime(booking.booking_date) }}
              </div>
              <div v-if="booking.notes" class="text-body2 q-mt-sm">
                {{ booking.notes }}
              </div>
            </div>
            <q-chip
              :color="getStatusColor(booking.status)"
              text-color="white"
              :label="getStatusLabel(booking.status)"
            />
          </div>
        </q-card-section>

        <q-card-actions>
          <q-btn
            v-if="booking.status === 'pending'"
            flat
            color="negative"
            @click="cancelBooking(booking.id)"
          >
            {{ $t('bookings.cancelBooking') }}
          </q-btn>
          <q-space />
          <q-btn flat color="primary">
            جزئیات
          </q-btn>
        </q-card-actions>
      </q-card>
    </div>
  </q-page>
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useBookingsStore } from '@/stores/bookings'
import { formatJalaliDateTime } from '@/utils/date'
import { Dialog, Notify } from 'quasar'
import type { BookingStatus } from '@/types'

const bookingsStore = useBookingsStore()

const loading = computed(() => bookingsStore.loading)
const bookings = computed(() => bookingsStore.getUserBookings())

const formatDateTime = (dateString: string): string => {
  return formatJalaliDateTime(dateString)
}

const getStatusColor = (status: BookingStatus): string => {
  switch (status) {
    case 'pending': return 'orange'
    case 'confirmed': return 'green'
    case 'cancelled': return 'red'
    case 'completed': return 'blue'
    default: return 'grey'
  }
}

const getStatusLabel = (status: BookingStatus): string => {
  switch (status) {
    case 'pending': return 'در انتظار'
    case 'confirmed': return 'تایید شده'
    case 'cancelled': return 'لغو شده'
    case 'completed': return 'تکمیل شده'
    default: return status
  }
}

const cancelBooking = (bookingId: number) => {
  Dialog.create({
    title: 'لغو رزرو',
    message: 'آیا از لغو این رزرو اطمینان دارید؟',
    cancel: true,
    persistent: true
  }).onOk(async () => {
    try {
      await bookingsStore.cancelBooking(bookingId)
      Notify.create({
        type: 'positive',
        message: 'رزرو با موفقیت لغو شد',
        position: 'top'
      })
    } catch {
      Notify.create({
        type: 'negative',
        message: 'خطا در لغو رزرو',
        position: 'top'
      })
    }
  })
}

onMounted(async () => {
  await bookingsStore.fetchBookings()
})
</script>

<style scoped>
.booking-card {
  transition: transform 0.2s;
}

.booking-card:hover {
  transform: translateY(-2px);
}
</style>