<template>
  <q-page class="modern-dashboard">
    <div class="dashboard-header fade-in">
      <div class="text-h3 text-primary q-mb-sm font-bold">
        <q-icon name="dashboard" size="md" class="q-mr-md" />
        {{ $t('admin.title') }}
      </div>
      <div class="text-subtitle1 text-muted">مدیریت و کنترل سیستم رزرو</div>
    </div>

    <!-- Statistics Cards -->
    <div class="row q-gutter-lg q-mb-xl stats-container">
      <div class="col-md-3 col-sm-6 col-xs-12">
        <q-card class="stat-card modern-card gradient-primary text-dark">
          <q-card-section class="text-center q-pa-lg">
            <q-icon name="people" size="64px" class="stat-icon" />
            <div class="text-h3 q-mt-md font-bold">{{ stats.totalUsers }}</div>
            <div class="text-subtitle1 text-dark">{{ $t('admin.totalUsers') }}</div>
          </q-card-section>
        </q-card>
      </div>

      <div class="col-md-3 col-sm-6 col-xs-12">
        <q-card class="stat-card modern-card gradient-secondary text-dark">
          <q-card-section class="text-center q-pa-lg">
            <q-icon name="medical_services" size="64px" class="stat-icon" />
            <div class="text-h3 q-mt-md font-bold">{{ stats.totalServices }}</div>
            <div class="text-subtitle1 text-dark">{{ $t('admin.totalServices') }}</div>
          </q-card-section>
        </q-card>
      </div>

      <div class="col-md-3 col-sm-6 col-xs-12">
        <q-card class="stat-card modern-card gradient-accent text-dark">
          <q-card-section class="text-center q-pa-lg">
            <q-icon name="event" size="64px" class="stat-icon" />
            <div class="text-h3 q-mt-md font-bold">{{ stats.totalBookings }}</div>
            <div class="text-subtitle1 text-dark">{{ $t('admin.totalBookings') }}</div>
          </q-card-section>
        </q-card>
      </div>

      <div class="col-md-3 col-sm-6 col-xs-12">
        <q-card class="stat-card modern-card" style="background: linear-gradient(135deg, #22c55e 0%, #16a34a 100%)">
          <q-card-section class="text-center q-pa-lg">
            <q-icon name="today" size="64px" class="stat-icon text-dark" />
            <div class="text-h3 text-dark q-mt-md font-bold">{{ stats.todayBookings }}</div>
            <div class="text-subtitle1 text-dark">{{ $t('admin.todayBookings') }}</div>
          </q-card-section>
        </q-card>
      </div>
    </div>

    <!-- Quick Actions -->
    <div class="row q-gutter-lg content-section">
      <div class="col-md-6 col-xs-12">
        <q-card class="modern-card action-card">
          <q-card-section class="q-pa-lg">
            <div class="section-header">
              <q-icon name="flash_on" size="sm" color="accent" class="q-mr-sm" />
              <span class="text-h6 text-primary font-bold">عملیات سریع</span>
            </div>

            <q-list class="q-mt-md">
              <q-item clickable v-ripple @click="$router.push('/admin/users')" class="action-item">
                <q-item-section avatar>
                  <div class="action-icon gradient-primary">
                    <q-icon name="people" color="dark" size="md" />
                  </div>
                </q-item-section>
                <q-item-section>
                  <q-item-label class="text-weight-bold">مدیریت کاربران</q-item-label>
                  <q-item-label caption class="text-muted">مشاهده و مدیریت کاربران سیستم</q-item-label>
                </q-item-section>
                <q-item-section side>
                  <q-icon name="arrow_forward_ios" size="sm" color="grey-5" />
                </q-item-section>
              </q-item>

              <q-item clickable v-ripple @click="$router.push('/admin/services')" class="action-item">
                <q-item-section avatar>
                  <div class="action-icon gradient-secondary">
                    <q-icon name="build" color="dark" size="md" />
                  </div>
                </q-item-section>
                <q-item-section>
                  <q-item-label class="text-weight-bold">مدیریت خدمات</q-item-label>
                  <q-item-label caption class="text-muted">افزودن و ویرایش خدمات</q-item-label>
                </q-item-section>
                <q-item-section side>
                  <q-icon name="arrow_forward_ios" size="sm" color="grey-5" />
                </q-item-section>
              </q-item>

              <q-item clickable v-ripple @click="$router.push('/admin/bookings')" class="action-item">
                <q-item-section avatar>
                  <div class="action-icon gradient-accent">
                    <q-icon name="assignment" color="dark" size="md" />
                  </div>
                </q-item-section>
                <q-item-section>
                  <q-item-label class="text-weight-bold">مدیریت رزروها</q-item-label>
                  <q-item-label caption class="text-muted">تایید و مدیریت رزروها</q-item-label>
                </q-item-section>
                <q-item-section side>
                  <q-icon name="arrow_forward_ios" size="sm" color="grey-5" />
                </q-item-section>
              </q-item>
            </q-list>
          </q-card-section>
        </q-card>
      </div>

      <div class="col-md-6 col-xs-12">
        <q-card class="modern-card recent-bookings-card">
          <q-card-section class="q-pa-lg">
            <div class="section-header">
              <q-icon name="schedule" size="sm" color="secondary" class="q-mr-sm" />
              <span class="text-h6 text-primary font-bold">آخرین رزروها</span>
              <q-space />
              <q-btn flat round dense icon="refresh" color="grey-6" size="sm" />
            </div>

            <q-list v-if="recentBookings.length > 0" class="q-mt-md recent-list">
              <q-item
                v-for="booking in recentBookings"
                :key="booking.id"
                class="recent-booking-item"
              >
                <q-item-section avatar>
                  <q-avatar size="40px" class="booking-avatar">
                    <q-icon name="event" color="dark" />
                  </q-avatar>
                </q-item-section>
                <q-item-section>
                  <q-item-label class="text-weight-bold">{{ booking.service_name }}</q-item-label>
                  <q-item-label caption class="text-muted">
                    {{ booking.user_mobile }} • {{ formatDate(booking.booking_date) }}
                  </q-item-label>
                </q-item-section>
                <q-item-section side>
                  <q-chip
                    :class="`status-${booking.status}`"
                    size="sm"
                    dense
                  >
                    {{ getStatusLabel(booking.status) }}
                  </q-chip>
                </q-item-section>
              </q-item>
            </q-list>

            <div v-else class="empty-state">
              <q-icon name="event_busy" size="64px" color="grey-4" class="q-mb-md" />
              <div class="text-h6 text-grey-6">رزروی یافت نشد</div>
              <div class="text-caption text-grey-5">هنوز رزروی ثبت نشده است</div>
            </div>
          </q-card-section>
        </q-card>
      </div>
    </div>
  </q-page>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useBookingsStore } from '@/stores/bookings'
import { formatJalaliDate } from '@/utils/date'
import type { BookingStatus } from '@/types'

const bookingsStore = useBookingsStore()

const stats = ref({
  totalUsers: 0,
  totalServices: 0,
  totalBookings: 0,
  todayBookings: 0
})

const recentBookings = computed(() =>
  bookingsStore.bookings.slice(0, 5)
)

const formatDate = (dateString: string): string => {
  return formatJalaliDate(dateString)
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

onMounted(async () => {
  await bookingsStore.fetchBookings()

  // Calculate stats
  stats.value = {
    totalUsers: 0, // Would need API call
    totalServices: 0, // Would need API call
    totalBookings: bookingsStore.bookings.length,
    todayBookings: bookingsStore.getTodayBookings().length
  }
})
</script>

<style scoped lang="scss">
.modern-dashboard {
  background-color: $grey-1;
  padding: 28px;
  min-height: 100vh;
}

.dashboard-header {
  text-align: center;
  margin-bottom: 32px;
  padding: 32px 0;
}

.stats-container {
  margin-bottom: 32px;
}

.stat-card {
  transition: all 0.3s ease;
  border: none;
  overflow: hidden;
  position: relative;
}

.stat-card:hover {
  transform: translateY(-8px) scale(1.02);
  box-shadow: $shadow-8;
}

.stat-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: rgba(255, 255, 255, 0.3);
}

.stat-icon {
  opacity: 0.9;
  margin-bottom: 1rem;
}

.content-section {
  margin-top: 2rem;
}

.action-card {
  border-left: 4px solid $orange-6;
}

.recent-bookings-card {
  border-left: 4px solid $secondary;
}

.section-header {
  display: flex;
  align-items: center;
  padding-bottom: 1rem;
  border-bottom: 2px solid $grey-4;
}

.action-item {
  border-radius: $generic-border-radius;
  margin: 0.5rem 0;
  transition: all 0.3s ease;
  border: 1px solid transparent;
}

.action-item:hover {
  background: $blue-2;
  border-color: $blue-4;
  transform: translateX(8px);
}

.action-icon {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: $shadow-4;
}

.recent-booking-item {
  border-radius: $generic-border-radius;
  margin: 0.5rem 0;
  transition: all 0.3s ease;
  border: 1px solid $grey-4;
  background: $grey-2;
}

.recent-booking-item:hover {
  background: $teal-2;
  border-color: $teal-4;
}

.booking-avatar {
  background: $secondary;
  color: black;
}

.status-pending {
  background: $orange-2;
  color: $orange-8;
  border: 1px solid $orange-4;
}

.status-confirmed {
  background: $green-2;
  color: $green-8;
  border: 1px solid $green-4;
}

.status-cancelled {
  background: $red-2;
  color: $red-8;
  border: 1px solid $red-4;
}

.status-completed {
  background: $blue-2;
  color: $blue-8;
  border: 1px solid $blue-4;
}

.empty-state {
  text-align: center;
  padding: 3rem 1rem;
}

.recent-list {
  max-height: 400px;
  overflow-y: auto;
}

@media (max-width: 768px) {
  .modern-dashboard {
    padding: 1rem;
  }

  .stats-container {
    margin-bottom: 2rem;
  }
}
</style>
