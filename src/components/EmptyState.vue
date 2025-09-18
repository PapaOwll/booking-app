<template>
  <div class="empty-state">
    <div class="empty-state-content">
      <div class="empty-state-icon">
        <q-icon :name="icon" :size="iconSize" :color="iconColor" />
      </div>

      <div class="empty-state-text">
        <h3 class="empty-state-title">{{ title }}</h3>
        <p class="empty-state-description">{{ description }}</p>
      </div>

      <div v-if="actionLabel" class="empty-state-action">
        <q-btn
          :label="actionLabel"
          :icon="actionIcon"
          color="primary"
          unelevated
          class="btn-modern"
          @click="handleAction"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Props {
  icon?: string
  iconSize?: string
  iconColor?: string
  title: string
  description?: string
  actionLabel?: string
  actionIcon?: string
}

withDefaults(defineProps<Props>(), {
  icon: 'inbox',
  iconSize: '80px',
  iconColor: 'grey-4',
  actionIcon: 'add'
})

const emit = defineEmits<{
  action: []
}>()

const handleAction = () => {
  emit('action')
}
</script>

<style scoped lang="scss">
.empty-state {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 300px;
  padding: 32px;
  text-align: center;
}

.empty-state-content {
  max-width: 400px;
  animation: fadeIn 0.5s ease-in;
}

.empty-state-icon {
  margin-bottom : 24px;;
  opacity: 0.7;
}

.empty-state-title {
  font-size: 1.5rem;
  font-weight: 600;
  color: $dark;
  margin: 0 0 24px 0;
}

.empty-state-description {
  color: $grey-7;
  font-size: 1rem;
  line-height: 1.6;
  margin: 0 0 28px 0;
}

.empty-state-action {
  margin-top: 28px;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
