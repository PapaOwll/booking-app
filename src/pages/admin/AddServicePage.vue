<template>
  <q-page class="add-service-page">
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
            <q-icon name="add_circle" class="q-mr-sm" />
            افزودن خدمت جدید
          </h1>
          <p class="text-subtitle2 text-grey-7">
            خدمت جدید را به سیستم اضافه کنید
          </p>
        </div>
      </div>

      <!-- Service Form -->
      <div class="form-container">
        <ServiceForm
          @success="handleSuccess"
          @cancel="handleCancel"
        />
      </div>
    </div>
  </q-page>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import { Notify } from 'quasar'
import ServiceForm from '@/components/ServiceForm.vue'
import type { Service } from '@/types'

const router = useRouter()

const goBack = () => {
  router.push('/services')
}

const handleSuccess = (service: Service) => {
  Notify.create({
    type: 'positive',
    message: `خدمت "${service.name}" با موفقیت افزوده شد`,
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
</script>

<style scoped lang="scss">
.add-service-page {
  background-color: $grey-1;
  min-height: 100vh;
  padding: map-get($space-lg , x);
}

.container {
  max-width: 1000px;
  margin: 0 auto;
}

.page-header {
  display: flex;
  align-items: flex-start;
  gap: map-get($space-md , x);
  margin-bottom: map-get($space-xl , x);
  padding: map-get($space-sm , x) 0;
}

.back-btn {
  margin-top: map-get($space-xs , x);
}

.header-content {
  flex: 1;
}

.form-container {
  background-color: $grey-1;
  border-radius: $generic-border-radius;
  overflow: hidden;
}

@media (max-width: 768px) {
  .add-service-page {
    padding: map-get($space-md , x);
  }

  .page-header {
    flex-direction: column;
    gap: map-get($space-sm , x);
  }

  .back-btn {
    align-self: flex-start;
    margin-top: 0;
  }
}
</style>
