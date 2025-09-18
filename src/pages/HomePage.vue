<template>
  <q-page class="modern-homepage">
    <!-- Hero Section -->
    <section class="hero-section">
      <div class="hero-content">
        <div class="hero-text fade-in">
          <div class="hero-icon">
            <q-icon name="medical_services" size="96px" color="dark"/>
          </div>
          <h1 class="hero-title">{{ $t('app.title') }}</h1>
          <p class="hero-subtitle">{{ $t('app.subtitle') }}</p>
        </div>

        <div v-if="!authStore.isAuthenticated" class="hero-actions">
          <q-btn
            size="xl"
            class="hero-button primary-button"
            no-caps
            unelevated
            @click="$router.push('/auth/register')"
          >
            <q-icon name="person_add" class="q-mr-sm"/>
            {{ $t('auth.register') }}
          </q-btn>
          <q-btn
            size="xl"
            class="hero-button secondary-button"
            no-caps
            unelevated
            @click="$router.push('/auth/login')"
          >
            <q-icon name="login" class="q-mr-sm"/>
            {{ $t('auth.login') }}
          </q-btn>
        </div>

        <div v-else class="hero-actions">
          <q-btn
            size="xl"
            class="hero-button primary-button"
            no-caps
            unelevated
            @click="$router.push('/services')"
          >
            <q-icon name="medical_services" class="q-mr-sm"/>
            {{ $t('services.title') }}
          </q-btn>
          <q-btn
            size="xl"
            class="hero-button secondary-button"
            no-caps
            unelevated
            @click="$router.push('/bookings')"
          >
            <q-icon name="event" class="q-mr-sm"/>
            {{ $t('bookings.title') }}
          </q-btn>
        </div>
      </div>
    </section>

    <!-- Services Preview -->
    <section class="q-pa-xl">
      <div class="container">
        <h2 class="text-h4 text-center q-mb-xl text-primary">{{ $t('services.title') }}</h2>

        <div v-if="servicesStore.loading" class="text-center">
          <q-spinner size="50px" color="primary"/>
        </div>

        <div v-else-if="services.length === 0" class="text-center text-grey-6">
          <q-icon name="medical_services" size="64px" class="q-mb-md"/>
          <div class="text-h6">{{ $t('services.noServices') }}</div>
        </div>

        <div v-else class="row q-gutter-lg justify-center">
          <q-card
            v-for="service in services.slice(0, 6)"
            :key="service.id"
            class="service-card cursor-pointer"
            style="width: 300px"
            @click="$router.push(`/services/${service.id}`)"
          >
            <q-card-section>
              <div class="text-h6 text-primary">{{ service.name }}</div>
              <div class="text-subtitle2 text-grey-7 q-mt-sm">
                {{ service.description }}
              </div>
            </q-card-section>

            <q-card-section class="q-pt-none">
              <div class="row items-center justify-between">
                <div class="text-h6 text-green-6">
                  {{ formatPrice(service.price) }} تومان
                </div>
                <div class="text-body2 text-grey-6">
                  <q-icon name="schedule" class="q-mr-xs"/>
                  {{ service.duration_minutes }} دقیقه
                </div>
              </div>
            </q-card-section>

            <q-card-actions>
              <q-btn
                v-if="authStore.isAuthenticated"
                color="primary"
                unelevated
                class="full-width"
                @click.stop="bookService(service)"
              >
                {{ $t('bookings.bookService') }}
              </q-btn>
              <q-btn
                v-else
                color="grey-6"
                outline
                class="full-width"
                @click.stop="$router.push('/auth/login')"
              >
                {{ $t('auth.login') }}
              </q-btn>
            </q-card-actions>
          </q-card>
        </div>

        <div v-if="services.length > 6" class="text-center q-mt-xl">
          <q-btn
            color="primary"
            outline
            size="lg"
            @click="$router.push('/services')"
          >
            مشاهده همه خدمات
          </q-btn>
        </div>
      </div>
    </section>

    <!-- Statistics (for authenticated users) -->
    <section v-if="authStore.isAuthenticated" class="bg-grey-2 q-pa-xl">
      <div class="container">
        <h2 class="text-h4 text-center q-mb-xl text-primary">آمار شما</h2>

        <div class="row q-gutter-lg justify-center">
          <q-card class="stat-card" style="width: 200px">
            <q-card-section class="text-center">
              <q-icon name="event" size="48px" color="primary"/>
              <div class="text-h4 text-primary q-mt-md">{{ userBookings.length }}</div>
              <div class="text-subtitle1">کل رزروها</div>
            </q-card-section>
          </q-card>

          <q-card class="stat-card" style="width: 200px">
            <q-card-section class="text-center">
              <q-icon name="schedule" size="48px" color="orange"/>
              <div class="text-h4 text-orange q-mt-md">{{ pendingBookings.length }}</div>
              <div class="text-subtitle1">در انتظار تایید</div>
            </q-card-section>
          </q-card>

          <q-card class="stat-card" style="width: 200px">
            <q-card-section class="text-center">
              <q-icon name="check_circle" size="48px" color="green"/>
              <div class="text-h4 text-green q-mt-md">{{ confirmedBookings.length }}</div>
              <div class="text-subtitle1">تایید شده</div>
            </q-card-section>
          </q-card>
        </div>
      </div>
    </section>
  </q-page>
</template>

<script setup lang="ts">
import {computed, onMounted} from 'vue'
import {useRouter} from 'vue-router'
import {useAuthStore} from '@/stores/auth'
import {useServicesStore} from '@/stores/services'
import {useBookingsStore} from '@/stores/bookings'
import {BookingStatus, type Service} from '@/types'

const router = useRouter()
const authStore = useAuthStore()
const servicesStore = useServicesStore()
const bookingsStore = useBookingsStore()

const services = computed(() => servicesStore.getActiveServices())
const userBookings = computed(() => bookingsStore.getUserBookings())
const pendingBookings = computed(() => bookingsStore.getBookingsByStatus(BookingStatus.PENDING))
const confirmedBookings = computed(() => bookingsStore.getBookingsByStatus(BookingStatus.CONFIRMED))

const formatPrice = (price: number): string => {
  return price.toLocaleString('fa-IR')
}

const bookService = (service: Service) => {
  router.push(`/services/${service.id}/book`)
}

onMounted(async () => {
  await servicesStore.fetchServices()
  if (authStore.isAuthenticated) {
    await bookingsStore.fetchBookings()
  }
})
</script>

<style scoped lang="scss">
.modern-homepage {
  background-color: $grey-1;
}

.hero-section {
  min-height: 100vh;
  background: linear-gradient(135deg, $primary 0%, $secondary 50%, $orange-6 100%);
  position: relative;
  overflow: hidden;
}

.hero-section::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><pattern id="grain" width="100" height="100" patternUnits="userSpaceOnUse"><circle cx="50" cy="50" r="1" fill="rgba(33,33,33,0.1)"/></pattern></defs><rect width="100" height="100" fill="url(%23grain)"/></svg>');
  opacity: 0.3;
}

.hero-content {
  position: relative;
  z-index: 2;
  height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: map-get($space-lg, x);
  max-width: 800px;
  margin: 0 auto;
}

.hero-icon {
  margin-bottom: map-get($space-lg, x);
  animation: float 3s ease-in-out infinite;
}

@keyframes float {
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-10px);
  }
}

.hero-title {
  font-size: 3.5rem;
  font-weight: 800;
  color: white !important;
  margin-bottom: map-get($space-md, x);
  text-shadow: 0 4px 8px rgba(255, 255, 255, 0.3);
  line-height: 1.2;
}

.hero-subtitle {
  font-size: 1.5rem;
  color: rgba(33, 33, 33, 0.9);
  margin-bottom: map-get($space-xl, x);
  font-weight: 400;
  text-shadow: 0 2px 4px rgba(255, 255, 255, 0.2);
}

.hero-actions {
  display: flex;
  gap: map-get($space-lg, x);
  flex-wrap: wrap;
  justify-content: center;
}

.hero-button {
  padding: map-get($space-md, x) map-get($space-xl, y);
  border-radius: $generic-border-radius;
  font-weight: 600;
  font-size: 1.1rem;
  transition: all 0.3s ease;
  min-width: 180px;
  box-shadow: $shadow-4;
}

.primary-button {
  background-color: $secondary;
  color: $dark !important;
}

.primary-button:hover {
  background-color: $secondary;
  transform: translateY(-3px);
  box-shadow: $shadow-8;
}

.secondary-button {
  background-color: $dark;
  color: $grey-1 !important;
}

.secondary-button:hover {
  background-color: $grey-8;
  transform: translateY(-3px);
  box-shadow: $shadow-8;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  width: 100%;
}

.service-card {
  transition: all 0.3s ease;
  border-radius: $generic-border-radius;
  border: 1px solid $grey-4;
  overflow: hidden;
  background-color: $grey-1;
}

.service-card:hover {
  transform: translateY(-8px);
  box-shadow: $shadow-8;
  border-color: $primary;
}

.stat-card {
  background-color: $grey-1;
  border-radius: $generic-border-radius;
  transition: all 0.3s ease;
  border: 1px solid $grey-4;
}

.stat-card:hover {
  transform: translateY(-5px);
  box-shadow: $shadow-4;
}

section {
  direction: rtl;
}

@media (max-width: 768px) {
  .hero-title {
    font-size: 2.5rem;
  }

  .hero-subtitle {
    font-size: 1.2rem;
  }

  .hero-actions {
    flex-direction: column;
    align-items: center;
  }

  .hero-button {
    width: 100%;
    max-width: 300px;
  }
}
</style>
