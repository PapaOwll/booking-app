<template>
  <q-page class="q-pa-lg">
    <div v-if="loading" class="text-center q-pa-xl">
      <q-spinner size="50px" color="primary" />
      <div class="q-mt-md">{{ $t('common.loading') }}</div>
    </div>

    <div v-else-if="!service" class="text-center q-pa-xl">
      <q-icon name="error" size="64px" class="text-grey-4 q-mb-md" />
      <div class="text-h6">خدمت مورد نظر یافت نشد</div>
      <q-btn class="q-mt-md" color="primary" @click="$router.push('/services')">
        بازگشت به لیست خدمات
      </q-btn>
    </div>

    <div v-else>
      <q-breadcrumbs class="q-mb-lg">
        <q-breadcrumbs-el label="خانه" icon="home" :to="'/'" />
        <q-breadcrumbs-el label="خدمات" icon="medical_services" :to="'/services'" />
        <q-breadcrumbs-el :label="service.name" />
      </q-breadcrumbs>

      <q-card>
        <q-card-section>
          <div class="text-h4 text-primary q-mb-md">{{ service.name }}</div>
          <p class="text-body1">{{ service.description || 'توضیحاتی ارائه نشده' }}</p>
        </q-card-section>

        <q-card-section>
          <div class="row q-gutter-lg">
            <div class="col-md-6">
              <q-list>
                <q-item>
                  <q-item-section avatar>
                    <q-icon name="attach_money" color="green" />
                  </q-item-section>
                  <q-item-section>
                    <q-item-label>قیمت</q-item-label>
                    <q-item-label caption>{{ formatPrice(service.price) }} تومان</q-item-label>
                  </q-item-section>
                </q-item>

                <q-item>
                  <q-item-section avatar>
                    <q-icon name="schedule" color="blue" />
                  </q-item-section>
                  <q-item-section>
                    <q-item-label>مدت زمان</q-item-label>
                    <q-item-label caption>{{ service.duration_minutes }} دقیقه</q-item-label>
                  </q-item-section>
                </q-item>

                <q-item>
                  <q-item-section avatar>
                    <q-icon name="people" color="orange" />
                  </q-item-section>
                  <q-item-section>
                    <q-item-label>ظرفیت</q-item-label>
                    <q-item-label caption>{{ service.max_capacity }} نفر</q-item-label>
                  </q-item-section>
                </q-item>
              </q-list>
            </div>
          </div>
        </q-card-section>

        <q-card-actions>
          <q-btn
            v-if="authStore.isAuthenticated && service.is_active"
            color="primary"
            size="lg"
            unelevated
            @click="bookService"
          >
            {{ $t('bookings.bookService') }}
          </q-btn>
          <q-btn
            v-else-if="!authStore.isAuthenticated"
            color="grey-6"
            size="lg"
            outline
            @click="$router.push('/auth/login')"
          >
            {{ $t('auth.login') }}
          </q-btn>
        </q-card-actions>
      </q-card>
    </div>
  </q-page>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useServicesStore } from '@/stores/services'
import type { Service } from '@/types'

const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()
const servicesStore = useServicesStore()

const service = ref<Service | null>(null)
const loading = ref(true)

const formatPrice = (price: number): string => {
  return price.toLocaleString('fa-IR')
}

const bookService = () => {
  router.push(`/services/${service.value?.id}/book`)
}

onMounted(async () => {
  try {
    const serviceId = parseInt(route.params.id as string)
    service.value = await servicesStore.getService(serviceId)
  } catch (error) {
    console.error('Error loading service:', error)
  } finally {
    loading.value = false
  }
})
</script>