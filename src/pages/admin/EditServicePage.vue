<template>
  <q-page class="edit-service-page">
    <div class="container">
      <!-- Page Header -->
      <div class="page-header">
        <q-btn
          flat
          round
          icon="arrow_back"
          color="primary"
          @click="goBack"
          class="back-btn"
        />
        <div class="header-content">
          <h1 class="text-h4 text-primary q-mb-sm">
            <q-icon name="edit" class="q-mr-sm" />
            ویرایش خدمت
          </h1>
          <p class="text-subtitle2 text-grey-7" v-if="service">
            ویرایش خدمت: {{ service.name }}
          </p>
        </div>
      </div>

      <!-- Loading State -->
      <div v-if="loading" class="loading-container">
        <q-card class="loading-card">
          <q-card-section class="text-center">
            <q-spinner-dots size="50px" color="primary" />
            <div class="text-h6 q-mt-md">در حال بارگذاری...</div>
          </q-card-section>
        </q-card>
      </div>

      <!-- Error State -->
      <div v-else-if="error" class="error-container">
        <q-card class="error-card">
          <q-card-section class="text-center">
            <q-icon name="error_outline" size="64px" color="negative" />
            <div class="text-h6 q-mt-md text-negative">خطا در بارگذاری خدمت</div>
            <div class="text-body2 text-grey-7 q-mt-sm">{{ error }}</div>
            <q-btn
              label="تلاش مجدد"
              color="primary"
              outline
              @click="loadService"
              class="q-mt-md"
            />
          </q-card-section>
        </q-card>
      </div>

      <!-- Service Form -->
      <div v-else-if="service" class="form-container">
        <ServiceForm
          :service="service"
          :service-id="serviceId"
          @success="handleSuccess"
          @cancel="handleCancel"
        />
      </div>
    </div>
  </q-page>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useServicesStore } from '@/stores/services'
import { Notify } from 'quasar'
import ServiceForm from '@/components/ServiceForm.vue'
import type { Service } from '@/types'

const router = useRouter()
const route = useRoute()
const servicesStore = useServicesStore()

const serviceId = parseInt(route.params.id as string)
const service = ref<Service | null>(null)
const loading = ref(true)
const error = ref('')

const goBack = () => {
  router.push('/services')
}

const loadService = async () => {
  loading.value = true
  error.value = ''

  try {
    // Check if service exists in store first
    const existingService = servicesStore.services.find(s => s.id === serviceId)

    if (existingService) {
      service.value = existingService
    } else {
      // If not in store, fetch it
      await servicesStore.fetchServices()
      const fetchedService = servicesStore.services.find(s => s.id === serviceId)

      if (fetchedService) {
        service.value = fetchedService
      } else {
        throw new Error('خدمت مورد نظر یافت نشد')
      }
    }
  } catch (err: unknown) {
    error.value = (err as Error).message || 'خطا در بارگذاری خدمت'

    Notify.create({
      type: 'negative',
      message: error.value,
      position: 'top',
      icon: 'error'
    })
  } finally {
    loading.value = false
  }
}

const handleSuccess = (updatedService: Service) => {
  Notify.create({
    type: 'positive',
    message: `خدمت "${updatedService.name}" با موفقیت ویرایش شد`,
    position: 'top',
    icon: 'check_circle',
    timeout: 4000
  })

  // Navigate back to services page
  router.push('/services')
}

const handleCancel = () => {
  router.push('/services')
}

onMounted(() => {
  if (!serviceId || isNaN(serviceId)) {
    error.value = 'شناسه خدمت معتبر نیست'
    loading.value = false
    return
  }

  loadService()
})
</script>

<style scoped lang="scss">
.edit-service-page {
  background-color: $grey-1;
  min-height: 100vh;
  padding: map-get($space-lg, x);
}

.container {
  max-width: 1000px;
  margin: 0 auto;
}

.page-header {
  display: flex;
  align-items: flex-start;
  gap: map-get($space-md, x);
  margin-bottom: map-get($space-xl, x);
  padding: map-get($space-md, x) 0;
}

.back-btn {
  margin-top: map-get($space-xs, x);
}

.header-content {
  flex: 1;
}

.loading-container,
.error-container,
.form-container {
  background-color: $grey-1;
  border-radius: $generic-border-radius;
  overflow: hidden;
}

.loading-card,
.error-card {
  background-color: $grey-1;
  box-shadow: $shadow-4;
  padding: map-get($space-xl, x);
}

@media (max-width: 768px) {
  .edit-service-page {
    padding: map-get($space-md, x);
  }

  .page-header {
    flex-direction: column;
    gap: map-get($space-sm, x);
  }

  .back-btn {
    align-self: flex-start;
    margin-top: 0;
  }
}
</style>