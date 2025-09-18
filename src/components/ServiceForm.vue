<template>
  <q-card class="service-form-card">
    <q-card-section class="card-header">
      <div class="text-h5 text-primary q-mb-sm">
        <q-icon :name="isEditing ? 'edit' : 'add'" class="q-mr-sm" />
        {{ isEditing ? 'ویرایش خدمت' : 'افزودن خدمت جدید' }}
      </div>
      <div class="text-subtitle2 text-grey-7">
        {{ isEditing ? 'اطلاعات خدمت را ویرایش کنید' : 'اطلاعات خدمت جدید را وارد کنید' }}
      </div>
    </q-card-section>

    <q-card-section>
      <q-form @submit="handleSubmit" class="service-form">
        <div class="form-group">
          <q-input
            v-model="form.name"
            label="نام خدمت *"
            outlined
            :rules="[required]"
            class="form-input"
          >
            <template v-slot:prepend>
              <q-icon name="medical_services" color="primary" />
            </template>
          </q-input>
        </div>

        <div class="form-group">
          <q-input
            v-model="form.description"
            label="توضیحات"
            type="textarea"
            outlined
            rows="3"
            class="form-input"
          >
            <template v-slot:prepend>
              <q-icon name="description" color="primary" />
            </template>
          </q-input>
        </div>

        <div class="row q-gutter-md">
          <div class="col-12 col-md-5">
            <q-input
              v-model.number="form.price"
              label="قیمت (تومان) *"
              type="number"
              outlined
              :rules="[required, priceValidation]"
              class="form-input"
              dir="ltr"
              suffix="تومان"
            >
              <template v-slot:prepend>
                <q-icon name="payments" color="green" />
              </template>
            </q-input>
          </div>

          <div class="col-12 col-md-3">
            <q-input
              v-model.number="form.duration_minutes"
              label="مدت زمان (دقیقه) *"
              type="number"
              outlined
              :rules="[required, durationValidation]"
              class="form-input"
              dir="ltr"
              suffix="دقیقه"
            >
              <template v-slot:prepend>
                <q-icon name="schedule" color="orange" />
              </template>
            </q-input>
          </div>

          <div class="col-12 col-md-3">
            <q-input
              v-model.number="form.max_capacity"
              label="ظرفیت حداکثر *"
              type="number"
              outlined
              :rules="[required, capacityValidation]"
              class="form-input"
              dir="ltr"
              suffix="نفر"
            >
              <template v-slot:prepend>
                <q-icon name="people" color="blue" />
              </template>
            </q-input>
          </div>
        </div>

        <div class="form-group" v-if="isEditing">
          <q-toggle
            v-model="form.is_active"
            label="خدمت فعال"
            color="positive"
            class="status-toggle"
          />
          <div class="text-caption text-grey-6 q-mt-xs">
            خدمات غیرفعال برای کاربران قابل مشاهده نیستند
          </div>
        </div>

        <div class="form-actions">
          <q-btn
            type="submit"
            :label="isEditing ? 'ذخیره تغییرات' : 'افزودن خدمت'"
            color="primary"
            :loading="loading"
            unelevated
            size="lg"
            :icon="isEditing ? 'save' : 'add'"
            class="submit-btn"
          />

          <q-btn
            label="لغو"
            color="grey-7"
            flat
            size="lg"
            icon="close"
            @click="handleCancel"
            class="cancel-btn"
          />
        </div>
      </q-form>
    </q-card-section>
  </q-card>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useServicesStore } from '@/stores/services'
import { Notify } from 'quasar'
import type { ServiceCreate, Service } from '@/types'

interface Props {
  serviceId?: number
  service?: Service
}

const props = defineProps<Props>()
const emit = defineEmits<{
  success: [service: Service]
  cancel: []
}>()

const router = useRouter()
const servicesStore = useServicesStore()

const loading = ref(false)
const isEditing = computed(() => !!props.serviceId || !!props.service)

const form = ref<ServiceCreate & { is_active?: boolean }>({
  name: '',
  description: '',
  price: 0,
  duration_minutes: 30,
  max_capacity: 1,
  is_active: true
})

// Validation functions
const required = (val: string | number) => {
  if (typeof val === 'string') {
    return !!val || 'این فیلد الزامی است'
  }
  return val !== null && val !== undefined && val > 0 || 'این فیلد الزامی است'
}

const priceValidation = (val: number) => {
  if (!val || val <= 0) return 'قیمت باید بیشتر از صفر باشد'
  if (val > 100000000) return 'قیمت نمی‌تواند بیش از 100 میلیون تومان باشد'
  return true
}

const durationValidation = (val: number) => {
  if (!val || val <= 0) return 'مدت زمان باید بیشتر از صفر باشد'
  if (val > 1440) return 'مدت زمان نمی‌تواند بیش از 24 ساعت باشد'
  return true
}

const capacityValidation = (val: number) => {
  if (!val || val <= 0) return 'ظرفیت باید بیشتر از صفر باشد'
  if (val > 1000) return 'ظرفیت نمی‌تواند بیش از 1000 نفر باشد'
  return true
}

const handleSubmit = async () => {
  loading.value = true

  try {
    let result: Service

    if (isEditing.value && (props.serviceId || props.service?.id)) {
      // Edit existing service
      const serviceId = props.serviceId || props.service!.id
      result = await servicesStore.updateService(serviceId, form.value)

      Notify.create({
        type: 'positive',
        message: 'خدمت با موفقیت ویرایش شد',
        position: 'top',
        icon: 'check_circle'
      })
    } else {
      // Create new service
      const { is_active, ...createData } = form.value
      result = await servicesStore.createService(createData)

      Notify.create({
        type: 'positive',
        message: 'خدمت جدید با موفقیت افزوده شد',
        position: 'top',
        icon: 'add_circle'
      })
    }

    emit('success', result)

    // Reset form if creating new service
    if (!isEditing.value) {
      resetForm()
    }

  } catch (error: unknown) {
    const message = (error as { response?: { data?: { detail?: string } } })?.response?.data?.detail
      || (isEditing.value ? 'خطا در ویرایش خدمت' : 'خطا در افزودن خدمت')

    Notify.create({
      type: 'negative',
      message,
      position: 'top',
      icon: 'error'
    })
  } finally {
    loading.value = false
  }
}

const handleCancel = () => {
  emit('cancel')
  if (!isEditing.value) {
    resetForm()
  }
}

const resetForm = () => {
  form.value = {
    name: '',
    description: '',
    price: 0,
    duration_minutes: 30,
    max_capacity: 1,
    is_active: true
  }
}

const loadServiceData = () => {
  if (props.service) {
    form.value = {
      name: props.service.name,
      description: props.service.description || '',
      price: props.service.price,
      duration_minutes: props.service.duration_minutes,
      max_capacity: props.service.max_capacity,
      is_active: props.service.is_active
    }
  }
}

onMounted(() => {
  if (isEditing.value) {
    loadServiceData()
  }
})

// Watch for service prop changes
import { watch } from 'vue'
watch(() => props.service, () => {
  if (props.service) {
    loadServiceData()
  }
}, { immediate: true })
</script>

<style scoped lang="scss">
.service-form-card {
  max-width: 800px;
  margin: 0 auto;
  background-color: $grey-1;
  border-radius: $generic-border-radius;
  box-shadow: $shadow-4;
}

.card-header {
  background-color: $grey-2;
  border-bottom: 1px solid $grey-4;
}

.service-form {
  display: flex;
  flex-direction: column;
  gap: map-get($space-lg , x);
}

.form-group {
  width: 100%;
}

.form-input {
  border-radius: $generic-border-radius;
}

.status-toggle {
  margin-top: map-get($space-md , x);
}

.form-actions {
  display: flex;
  gap: map-get($space-md, x);
  margin-top: map-get($space-xl, x);
  justify-content: flex-start;
}

.submit-btn {
  min-width: 160px;
  border-radius: $generic-border-radius;
}

.cancel-btn {
  min-width: 120px;
  border-radius: $generic-border-radius;
}

@media (max-width: 768px) {
  .form-actions {
    flex-direction: column;
  }

  .submit-btn,
  .cancel-btn {
    width: 100%;
  }
}
</style>
