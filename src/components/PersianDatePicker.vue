<template>
  <div class="persian-date-picker">
    <q-input
      :model-value="displayValue"
      :label="label"
      outlined
      readonly
      :rules="rules"
      @click="showDatePicker = true"
    >
      <template v-slot:prepend>
        <q-icon name="event" class="cursor-pointer" @click="showDatePicker = true" />
      </template>
    </q-input>

    <q-dialog v-model="showDatePicker">
      <q-card class="date-picker-card">
        <q-card-section class="bg-primary text-white">
          <div class="text-h6">انتخاب تاریخ</div>
        </q-card-section>

        <q-card-section>
          <div class="row q-gutter-md">
            <!-- Year Selection -->
            <div class="col">
              <q-select
                v-model="selectedYear"
                :options="yearOptions"
                label="سال"
                outlined
                dense
              />
            </div>

            <!-- Month Selection -->
            <div class="col">
              <q-select
                v-model="selectedMonth"
                :options="monthOptions"
                label="ماه"
                outlined
                dense
                option-label="name"
                option-value="value"
              />
            </div>

            <!-- Day Selection -->
            <div class="col">
              <q-select
                v-model="selectedDay"
                :options="dayOptions"
                label="روز"
                outlined
                dense
              />
            </div>
          </div>

          <!-- Time Selection (if includeTime is true) -->
          <div v-if="includeTime" class="row q-gutter-md q-mt-md">
            <div class="col">
              <q-select
                v-model="selectedHour"
                :options="hourOptions"
                label="ساعت"
                outlined
                dense
              />
            </div>
            <div class="col">
              <q-select
                v-model="selectedMinute"
                :options="minuteOptions"
                label="دقیقه"
                outlined
                dense
              />
            </div>
          </div>
        </q-card-section>

        <q-card-actions align="right">
          <q-btn flat label="لغو" @click="showDatePicker = false" />
          <q-btn
            color="primary"
            label="تایید"
            @click="confirmDate"
            :disable="!isValidSelection"
          />
        </q-card-actions>
      </q-card>
    </q-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import {
  getCurrentJalaliDate,
  isValidJalaliDate,
  jalaliToISO,
  ISOToJalaliDateTime
} from '@/utils/date'
import jMoment from 'jalali-moment'

interface Props {
  modelValue?: string
  label?: string
  includeTime?: boolean
  rules?: Array<(val: string) => boolean | string>
  minDate?: string
  maxDate?: string
}

const props = withDefaults(defineProps<Props>(), {
  label: 'تاریخ',
  includeTime: false,
  rules: () => []
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

jMoment.locale('fa')

const showDatePicker = ref(false)
const selectedYear = ref<number>()
const selectedMonth = ref<number>()
const selectedDay = ref<number>()
const selectedHour = ref<number>(9)
const selectedMinute = ref<number>(0)

// Persian month names
const persianMonths = [
  { name: 'فروردین', value: 1 },
  { name: 'اردیبهشت', value: 2 },
  { name: 'خرداد', value: 3 },
  { name: 'تیر', value: 4 },
  { name: 'مرداد', value: 5 },
  { name: 'شهریور', value: 6 },
  { name: 'مهر', value: 7 },
  { name: 'آبان', value: 8 },
  { name: 'آذر', value: 9 },
  { name: 'دی', value: 10 },
  { name: 'بهمن', value: 11 },
  { name: 'اسفند', value: 12 }
]

// Generate year options (current year ± 10 years)
const yearOptions = computed(() => {
  const currentYear = jMoment().jYear()
  const years = []
  for (let i = currentYear - 5; i <= currentYear + 10; i++) {
    years.push(i)
  }
  return years
})

const monthOptions = computed(() => persianMonths)

// Generate day options based on selected year and month
const dayOptions = computed(() => {
  if (!selectedYear.value || !selectedMonth.value) return []

  const daysInMonth = jMoment(`${selectedYear.value}/${selectedMonth.value}/1`, 'jYYYY/jM/jD').jDaysInMonth()
  const days = []
  for (let i = 1; i <= daysInMonth; i++) {
    days.push(i)
  }
  return days
})

const hourOptions = computed(() => {
  const hours = []
  for (let i = 0; i < 24; i++) {
    hours.push(i)
  }
  return hours
})

const minuteOptions = computed(() => {
  const minutes = []
  for (let i = 0; i < 60; i += 15) {
    minutes.push(i)
  }
  return minutes
})

const isValidSelection = computed(() => {
  if (!selectedYear.value || !selectedMonth.value || !selectedDay.value) return false

  // Check if selected date is valid
  try {
    const jalaliDate = `${selectedYear.value}/${selectedMonth.value.toString().padStart(2, '0')}/${selectedDay.value.toString().padStart(2, '0')}`
    const isValid = isValidJalaliDate(jalaliDate)

    if (!isValid) return false

    // Check min/max date constraints if provided
    if (props.minDate) {
      const minMoment = jMoment(props.minDate)
      const selectedMoment = jMoment(jalaliDate, 'jYYYY/jMM/jDD')
      if (selectedMoment.isBefore(minMoment, 'day')) return false
    }

    if (props.maxDate) {
      const maxMoment = jMoment(props.maxDate)
      const selectedMoment = jMoment(jalaliDate, 'jYYYY/jMM/jDD')
      if (selectedMoment.isAfter(maxMoment, 'day')) return false
    }

    return true
  } catch {
    return false
  }
})

const displayValue = computed(() => {
  if (!props.modelValue) return ''

  if (props.includeTime) {
    const { date, time } = ISOToJalaliDateTime(props.modelValue)
    return `${date} ${time}`
  } else {
    return jMoment(props.modelValue).format('jYYYY/jMM/jDD')
  }
})

const confirmDate = () => {
  if (!isValidSelection.value) return

  try {
    const jalaliDate = `${selectedYear.value}/${selectedMonth.value.toString().padStart(2, '0')}/${selectedDay.value.toString().padStart(2, '0')}`

    if (props.includeTime) {
      const time = `${selectedHour.value.toString().padStart(2, '0')}:${selectedMinute.value.toString().padStart(2, '0')}`
      const isoDate = jalaliToISO(jalaliDate, time)
      emit('update:modelValue', isoDate)
    } else {
      const isoDate = jalaliToISO(jalaliDate)
      emit('update:modelValue', isoDate)
    }

    showDatePicker.value = false
  } catch (error) {
    console.error('Error setting date:', error)
  }
}

// Initialize with current date or provided value
const initializeDate = () => {
  if (props.modelValue) {
    const { date } = ISOToJalaliDateTime(props.modelValue)
    const [year, month, day] = date.split('/').map(Number)
    selectedYear.value = year
    selectedMonth.value = month
    selectedDay.value = day

    if (props.includeTime) {
      const moment = jMoment(props.modelValue)
      selectedHour.value = moment.hour()
      selectedMinute.value = moment.minute()
    }
  } else {
    const currentDate = getCurrentJalaliDate()
    const [year, month, day] = currentDate.split('/').map(Number)
    selectedYear.value = year
    selectedMonth.value = month
    selectedDay.value = day
  }
}

// Watch for modelValue changes
watch(() => props.modelValue, () => {
  initializeDate()
}, { immediate: true })

// Reset day when month/year changes
watch([selectedYear, selectedMonth], () => {
  if (selectedDay.value && dayOptions.value.length > 0) {
    if (!dayOptions.value.includes(selectedDay.value)) {
      selectedDay.value = Math.min(selectedDay.value, Math.max(...dayOptions.value))
    }
  }
})
</script>

<style scoped lang="scss">
.date-picker-card {
  min-width: 400px;
}

@media (max-width: 768px) {
  .date-picker-card {
    min-width: 300px;
  }
}
</style>