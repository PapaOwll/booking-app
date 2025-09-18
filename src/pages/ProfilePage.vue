<template>
  <q-page class="q-pa-lg">
    <div class="row justify-center">
      <div class="col-12 col-md-8">
        <q-card>
          <q-card-section>
            <div class="text-h4 text-primary q-mb-md">{{ $t('profile.title') }}</div>
            <p class="text-subtitle1 text-grey-7">مدیریت اطلاعات حساب کاربری</p>
          </q-card-section>

          <q-card-section>
            <q-form @submit="updateProfile" class="q-gutter-md">
              <div class="row q-gutter-md">
                <q-input
                  v-model="form.first_name"
                  :label="$t('auth.firstName')"
                  outlined
                  class="col"
                  :rules="[required]"
                />
                <q-input
                  v-model="form.last_name"
                  :label="$t('auth.lastName')"
                  outlined
                  class="col"
                  :rules="[required]"
                />
              </div>

              <q-input
                v-model="form.mobile"
                label="شماره موبایل"
                outlined
                :rules="[required, mobileValidation]"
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
                outlined
                readonly
                dir="ltr"
              />

              <div class="q-mt-lg">
                <q-btn
                  type="submit"
                  color="primary"
                  :loading="loading"
                  class="q-mr-md"
                >
                  {{ $t('common.save') }}
                </q-btn>
                <q-btn
                  flat
                  color="primary"
                  @click="showChangePassword = true"
                >
                  {{ $t('profile.changePassword') }}
                </q-btn>
              </div>
            </q-form>
          </q-card-section>
        </q-card>

        <!-- User Statistics -->
        <q-card class="q-mt-lg">
          <q-card-section>
            <div class="text-h6 text-primary q-mb-md">آمار شما</div>

            <div class="row q-gutter-md">
              <q-card class="col stat-card" flat bordered>
                <q-card-section class="text-center">
                  <q-icon name="event" size="32px" color="primary" />
                  <div class="text-h6 text-primary q-mt-sm">{{ totalBookings }}</div>
                  <div class="text-caption">کل رزروها</div>
                </q-card-section>
              </q-card>

              <q-card class="col stat-card" flat bordered>
                <q-card-section class="text-center">
                  <q-icon name="schedule" size="32px" color="orange" />
                  <div class="text-h6 text-orange q-mt-sm">{{ pendingBookings }}</div>
                  <div class="text-caption">در انتظار</div>
                </q-card-section>
              </q-card>

              <q-card class="col stat-card" flat bordered>
                <q-card-section class="text-center">
                  <q-icon name="check_circle" size="32px" color="green" />
                  <div class="text-h6 text-green q-mt-sm">{{ confirmedBookings }}</div>
                  <div class="text-caption">تایید شده</div>
                </q-card-section>
              </q-card>
            </div>
          </q-card-section>
        </q-card>
      </div>
    </div>

    <!-- Change Password Dialog -->
    <q-dialog v-model="showChangePassword">
      <q-card style="min-width: 400px">
        <q-card-section>
          <div class="text-h6">{{ $t('profile.changePassword') }}</div>
        </q-card-section>

        <q-card-section class="q-pt-none">
          <q-form @submit="changePassword" class="q-gutter-md">
            <q-input
              v-model="passwordForm.currentPassword"
              :label="$t('profile.currentPassword')"
              type="password"
              outlined
              dir="ltr"
            />
            <q-input
              v-model="passwordForm.newPassword"
              :label="$t('profile.newPassword')"
              type="password"
              outlined
              dir="ltr"
            />
            <q-input
              v-model="passwordForm.confirmPassword"
              :label="$t('auth.confirmPassword')"
              type="password"
              outlined
              dir="ltr"
            />
          </q-form>
        </q-card-section>

        <q-card-actions align="right">
          <q-btn flat label="لغو" v-close-popup />
          <q-btn color="primary" label="تغییر رمز" @click="changePassword" />
        </q-card-actions>
      </q-card>
    </q-dialog>
  </q-page>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { useBookingsStore } from '@/stores/bookings'
import { required } from '@/utils/validation'
import { BookingStatus } from '@/types'
import { Notify } from 'quasar'

const authStore = useAuthStore()
const bookingsStore = useBookingsStore()

const loading = ref(false)
const showChangePassword = ref(false)

const form = ref({
  first_name: '',
  last_name: '',
  mobile: '',
  username: ''
})

const mobileValidation = (val: string) => {
  if (!val) return 'شماره موبایل الزامی است'
  if (!/^09\d{9}$/.test(val)) return 'شماره موبایل باید با 09 شروع شود و 11 رقم باشد'
  return true
}

const passwordForm = ref({
  currentPassword: '',
  newPassword: '',
  confirmPassword: ''
})

const totalBookings = computed(() => bookingsStore.getUserBookings().length)
const pendingBookings = computed(() => bookingsStore.getBookingsByStatus(BookingStatus.PENDING).length)
const confirmedBookings = computed(() => bookingsStore.getBookingsByStatus(BookingStatus.CONFIRMED).length)

const updateProfile = async () => {
  loading.value = true
  try {
    await authStore.updateProfile(form.value)
    Notify.create({
      type: 'positive',
      message: 'پروفایل با موفقیت به‌روزرسانی شد',
      position: 'top'
    })
  } catch {
    Notify.create({
      type: 'negative',
      message: 'خطا در به‌روزرسانی پروفایل',
      position: 'top'
    })
  } finally {
    loading.value = false
  }
}

const changePassword = async () => {
  // Password change logic would go here
  Notify.create({
    type: 'info',
    message: 'تغییر رمز عبور به زودی فعال خواهد شد',
    position: 'top'
  })
  showChangePassword.value = false
}

onMounted(async () => {
  if (authStore.user) {
    form.value = {
      first_name: authStore.user.first_name,
      last_name: authStore.user.last_name,
      mobile: authStore.user.mobile,
      username: authStore.user.username
    }
  }

  await bookingsStore.fetchBookings()
})
</script>

<style scoped>
.stat-card {
  transition: transform 0.2s;
}

.stat-card:hover {
  transform: translateY(-2px);
}
</style>