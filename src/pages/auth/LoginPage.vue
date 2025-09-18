<template>
  <q-page class="auth-page">
    <div class="auth-container">
      <q-card class="auth-card modern-card">
        <q-card-section class="auth-header">
          <div class="auth-logo">
            <q-icon name="medical_services" size="64px" color="primary"/>
          </div>
          <div class="text-h4 text-primary q-mb-sm font-bold">{{ $t('auth.loginTitle') }}</div>
          <div class="text-subtitle1 text-muted">{{ $t('app.subtitle') }}</div>
        </q-card-section>

        <q-card-section class="auth-form-section">
          <q-form @submit="handleLogin" class="auth-form">
            <div class="form-group">
              <q-input
                name="mobile"
                v-model="form.mobile"
                label="شماره موبایل"
                class="modern-input"
                outlined
                dir="ltr"
                placeholder="09123456789"
                :rules="[mobileValidation]"
              >
                <template v-slot:prepend>
                  <q-icon name="phone" color="primary"/>
                </template>
              </q-input>
            </div>

            <div class="form-group">
              <q-input
                name="password"
                v-model="form.password"
                label="رمز عبور"
                type="password"
                class="modern-input"
                outlined
              >
                <template v-slot:prepend>
                  <q-icon name="lock" color="primary"/>
                </template>
              </q-input>
            </div>

            <div class="form-actions">
              <q-btn
                type="submit"
                :loading="authStore.loading"
                class="auth-button gradient-primary"
                size="lg"
                color="primary"
                no-caps
                unelevated
              >
                <q-icon name="login" class="q-mr-sm"/>
                {{ $t('auth.loginButton') }}
              </q-btn>
            </div>

            <div class="forgot-password">
              <router-link to="/auth/forgot-password" class="forgot-link">
                <q-icon name="help" size="sm" class="q-mr-xs"/>
                {{ $t('auth.forgotPassword') }}
              </router-link>
            </div>
          </q-form>
        </q-card-section>

        <q-separator class="auth-separator"/>

        <q-card-section class="auth-footer">
          <div class="signup-prompt">
            <span class="text-muted">{{ $t('auth.dontHaveAccount') }}</span>
            <router-link to="/auth/register" class="signup-link">
              {{ $t('auth.register') }}
              <q-icon name="arrow_forward" size="sm" class="q-ml-xs"/>
            </router-link>
          </div>
        </q-card-section>
      </q-card>
    </div>
  </q-page>
</template>

<script setup lang="ts">
import {ref} from 'vue'
import {useRouter, useRoute} from 'vue-router'
import {useAuthStore} from '@/stores/auth'
import {ErrorHandler} from '@/utils/errorHandler'
import type {UserLogin} from '@/types'
import type {AxiosError} from 'axios'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()

const form = ref<UserLogin>({
  mobile: '',
  password: ''
})

const mobileValidation = (val: string) => {
  if (!val) return 'شماره موبایل الزامی است'
  if (!/^09\d{9}$/.test(val)) return 'شماره موبایل باید با 09 شروع شود و 11 رقم باشد'
  return true
}

const handleLogin = async () => {
  try {
    await authStore.login(form.value)

    // Redirect to intended page or home
    const redirectPath = route.query.redirect as string || '/'
    router.push(redirectPath)
  } catch (error) {
    ErrorHandler.showErrorNotification(error as AxiosError<unknown>, 'خطا در ورود به سیستم')
  }
}
</script>

<style scoped lang="scss">
.auth-page {
  min-height: 100vh;
  background-color: $grey-1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: map-get($space-lg, x);
}

.auth-container {
  width: 100%;
  max-width: 450px;
}

.auth-card {
  border-radius: $generic-border-radius;
  box-shadow: $shadow-4;
  border: 1px solid $grey-4;
  overflow: hidden;
  direction: rtl;
  background-color: $grey-1;
}

.auth-header {
  text-align: center;
  padding: 24px;
  background-color: $grey-2;
}

.auth-logo {
  margin-bottom : 24px;;
}

.auth-form-section {
  padding: map-get($space-lg, x);
  background-color: $grey-1;
}

.auth-form {
  display: flex;
  flex-direction: column;
  gap: 32px;
}

.form-group {
  position: relative;
}

.modern-input {
  border-radius: $generic-border-radius;
}

.form-actions {
  margin-top: 24px;
}

.auth-button {
  width: 100%;
  height: 56px;
  border-radius: $generic-border-radius;
  font-weight: 600;
  font-size: 1rem;
  color: $dark !important;
  transition: all 0.3s ease;
}

.auth-button:hover {
  transform: translateY(-2px);
  box-shadow: $shadow-4;
}

.forgot-password {
  text-align: center;
  margin-top: 24px;
}

.forgot-link {
  color: $grey-7;
  text-decoration: none;
  font-size: 0.9rem;
  transition: all 0.3s ease;
  display: inline-flex;
  align-items: center;
}

.forgot-link:hover {
  color: $primary;
}

.auth-separator {
  margin: 0;
  background: $grey-4;
}

.auth-footer {
  text-align: center;
  padding: map-get($space-lg, x);
  background-color: $grey-2;
}

.signup-prompt {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  flex-wrap: wrap;
}

.signup-link {
  color: $primary;
  text-decoration: none;
  font-weight: 600;
  transition: all 0.3s ease;
  display: inline-flex;
  align-items: center;
}

.signup-link:hover {
  color: $primary;
  transform: translateX(-2px);
}

@media (max-width: 480px) {
  .auth-page {
    padding: 24px;
  }

  .auth-header {
    padding: 1rem;
  }

  .auth-form-section {
    padding: 24px;
  }

  .auth-footer {
    padding: 24px;
  }
}
</style>
