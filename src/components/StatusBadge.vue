<template>
  <q-chip
    :color="chipColor"
    :text-color="textColor"
    :icon="chipIcon"
    :outline="outline"
    :class="chipClass"
    :size="size"
  >
    {{ label }}
  </q-chip>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { BookingStatus } from '@/types'

interface Props {
  status: BookingStatus | string
  size?: 'xs' | 'sm' | 'md' | 'lg'
  outline?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  size: 'md',
  outline: false
})

const chipColor = computed(() => {
  switch (props.status) {
    case BookingStatus.PENDING:
      return 'warning'
    case BookingStatus.CONFIRMED:
      return 'positive'
    case BookingStatus.CANCELLED:
      return 'negative'
    case BookingStatus.COMPLETED:
      return 'blue-grey'
    case 'active':
      return 'positive'
    case 'inactive':
      return 'negative'
    case 'success':
      return 'positive'
    case 'error':
      return 'negative'
    case 'info':
      return 'info'
    default:
      return 'grey'
  }
})

const textColor = computed(() => {
  return props.outline ? chipColor.value : 'dark'
})

const chipIcon = computed(() => {
  switch (props.status) {
    case BookingStatus.PENDING:
      return 'schedule'
    case BookingStatus.CONFIRMED:
      return 'check_circle'
    case BookingStatus.CANCELLED:
      return 'cancel'
    case BookingStatus.COMPLETED:
      return 'task_alt'
    case 'active':
      return 'check_circle'
    case 'inactive':
      return 'block'
    case 'success':
      return 'check_circle'
    case 'error':
      return 'error'
    case 'info':
      return 'info'
    default:
      return undefined
  }
})

const label = computed(() => {
  switch (props.status) {
    case BookingStatus.PENDING:
      return 'در انتظار تایید'
    case BookingStatus.CONFIRMED:
      return 'تایید شده'
    case BookingStatus.CANCELLED:
      return 'لغو شده'
    case BookingStatus.COMPLETED:
      return 'تکمیل شده'
    case 'active':
      return 'فعال'
    case 'inactive':
      return 'غیرفعال'
    case 'success':
      return 'موفق'
    case 'error':
      return 'خطا'
    case 'info':
      return 'اطلاع'
    default:
      return props.status
  }
})

const chipClass = computed(() => {
  return {
    'status-badge': true,
    'status-badge-outline': props.outline
  }
})
</script>

<style scoped lang="scss">
.status-badge {
  font-weight: 500;
  border-radius: $generic-border-radius;
  transition: all 0.2s ease;
}

.status-badge:hover {
  transform: translateY(-1px);
  box-shadow: $shadow-2;
}

.status-badge-outline {
  background: transparent !important;
  border: 2px solid currentColor;
}
</style>