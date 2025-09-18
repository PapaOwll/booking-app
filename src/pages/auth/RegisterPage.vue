<template>
  <q-page class="flex flex-center bg-grey-2">
    <q-card class="q-pa-lg shadow-2" style="width: 450px; max-width: 90vw;">
      <q-card-section class="text-center">
        <div class="text-h4 text-primary q-mb-md">{{ $t('auth.registerTitle') }}</div>
        <div class="text-subtitle2 text-grey-7">{{ $t('app.subtitle') }}</div>
      </q-card-section>

      <q-card-section>
        <q-form @submit="handleRegister" class="q-gutter-md">
          <div class="row q-gutter-sm">
            <q-input
              v-model="form.first_name"
              :label="$t('auth.firstName')"
              :rules="[required]"
              filled
              outlined
              class="col"
            >
              <template v-slot:prepend>
                <q-icon name="person_outline" />
              </template>
            </q-input>

            <q-input
              v-model="form.last_name"
              :label="$t('auth.lastName')"
              :rules="[required]"
              filled
              outlined
              class="col"
            >
            </q-input>
          </div>

          <q-input
            v-model="form.mobile"
            label="شماره موبایل"
            :rules="[required, mobileValidation]"
            filled
            outlined
            dir="ltr"
            placeholder="09123456789"
          >
            <template v-slot:prepend>
              <q-icon name="phone" />
            </template>
          </q-input>

          <q-input
            v-model="form.username"
            :label="$t('auth.username')"
            :rules="[required, username]"
            filled
            outlined
            dir="ltr"
          >
            <template v-slot:prepend>
              <q-icon name="person" />
            </template>
          </q-input>

          <q-input
            v-model="form.password"
            :label="$t('auth.password')"
            :rules="[required, password]"
            type="password"
            filled
            outlined
            dir="ltr"
          >
            <template v-slot:prepend>
              <q-icon name="lock" />
            </template>
          </q-input>

          <q-input
            v-model="confirmPasswordValue"
            :label="$t('auth.confirmPassword')"
            :rules="[required, confirmPassword(form.password)]"
            type="password"
            filled
            outlined
            dir="ltr"
          >
            <template v-slot:prepend>
              <q-icon name="lock_outline" />
            </template>
          </q-input>

          <div class="q-mt-lg">
            <q-btn
              type="submit"
              :loading="authStore.loading"
              color="primary"
              class="full-width"
              size="lg"
              unelevated
            >
              {{ $t('auth.registerButton') }}
            </q-btn>
          </div>
        </q-form>
      </q-card-section>

      <q-separator />

      <q-card-section class="text-center">
        <div class="text-subtitle2">
          {{ $t('auth.alreadyHaveAccount') }}
          <router-link to="/auth/login" class="text-primary text-weight-bold">
            {{ $t('auth.login') }}
          </router-link>
        </div>
      </q-card-section>
    </q-card>
  </q-page>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { required, username, password, confirmPassword } from '@/utils/validation'
import { Notify } from 'quasar'
import type { UserCreate } from '@/types'

const router = useRouter()
const authStore = useAuthStore()

const form = ref<UserCreate>({
  first_name: '',
  last_name: '',
  mobile: '',
  username: '',
  password: ''
})

const confirmPasswordValue = ref('')

const mobileValidation = (val: string) => {
  if (!val) return 'شماره موبایل الزامی است'
  if (!/^09\d{9}$/.test(val)) return 'شماره موبایل باید با 09 شروع شود و 11 رقم باشد'
  return true
}

const handleRegister = async () => {
  try {
    await authStore.register(form.value)
    Notify.create({
      type: 'positive',
      message: 'حساب کاربری با موفقیت ایجاد شد',
      position: 'top'
    })
    router.push('/')
  } catch (error: unknown) {
    const message = (error as { response?: { data?: { detail?: string } } })?.response?.data?.detail || 'خطا در ایجاد حساب کاربری'
    Notify.create({
      type: 'negative',
      message,
      position: 'top'
    })
  }
}
</script>

<style scoped>
.q-card {
  direction: rtl;
}
</style>