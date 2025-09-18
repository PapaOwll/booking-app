<template>
  <q-dialog :model-value="show" persistent seamless>
    <div class="loading-overlay">
      <q-card class="loading-card modern-card">
        <q-card-section class="text-center q-pa-lg">
          <q-spinner-dots
            color="primary"
            size="60px"
            class="q-mb-md"
          />
          <div class="text-h6 text-primary q-mb-sm">{{ title }}</div>
          <div class="text-subtitle2 text-grey-6">{{ message }}</div>
          <q-linear-progress
            v-if="showProgress"
            :value="progress / 100"
            color="primary"
            class="q-mt-md"
            rounded
          />
        </q-card-section>
      </q-card>
    </div>
  </q-dialog>
</template>

<script setup lang="ts">
interface Props {
  show: boolean
  title?: string
  message?: string
  showProgress?: boolean
  progress?: number
}

withDefaults(defineProps<Props>(), {
  title: 'در حال بارگذاری...',
  message: 'لطفا صبر کنید',
  showProgress: false,
  progress: 0
})
</script>

<style scoped lang="scss">
.loading-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(8px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
}

.loading-card {
  min-width: 300px;
  background-color: $grey-1;
  border-radius: $generic-border-radius;
  box-shadow: $shadow-8;
  animation: fadeInScale 0.3s ease-out;
}

@keyframes fadeInScale {
  from {
    opacity: 0;
    transform: scale(0.8);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}
</style>