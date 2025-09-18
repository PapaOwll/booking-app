<template>
  <PersianDatePicker
    :model-value="modelValue"
    :label="label"
    :include-time="false"
    :rules="rules"
    :min-date="minDate"
    :max-date="maxDate"
    @update:model-value="$emit('update:modelValue', $event)"
  />
</template>

<script setup lang="ts">
import PersianDatePicker from './PersianDatePicker.vue'

interface Props {
  modelValue?: string
  label?: string
  rules?: Array<(val: string) => boolean | string>
  minDate?: string
  maxDate?: string
}

defineProps<Props>()
defineEmits<{
  'update:modelValue': [value: string]
}>()
</script>