<template>
  <q-layout view="hHh lpR fff" >
    <q-header elevated class="gradient-primary">
      <q-toolbar class="q-px-md">
        <q-btn
          flat
          dense
          round
          icon="menu"
          aria-label="Menu"
          @click="toggleLeftDrawer"
        />

        <q-toolbar-title class="text-center text-white font-bold text-h5">
          <q-icon name="medical_services" size="sm" class="q-mr-sm"/>
          {{ $t('app.title') }}
        </q-toolbar-title>

        <q-space/>

        <div v-if="authStore.isAuthenticated" class="q-gutter-sm row items-center">
          <q-btn flat round dense icon="account_circle" class="text-white">
            <q-menu class="modern-card">
              <q-list style="min-width: 220px" class="q-pa-sm">
                <q-item clickable v-close-popup @click="$router.push('/profile')">
                  <q-item-section avatar>
                    <q-icon name="person"/>
                  </q-item-section>
                  <q-item-section>{{ $t('navigation.profile') }}</q-item-section>
                </q-item>

                <q-item v-if="authStore.isAdmin" clickable v-close-popup
                        @click="$router.push('/admin')">
                  <q-item-section avatar>
                    <q-icon name="admin_panel_settings"/>
                  </q-item-section>
                  <q-item-section>{{ $t('navigation.admin') }}</q-item-section>
                </q-item>

                <q-separator/>

                <q-item clickable v-close-popup @click="logout">
                  <q-item-section avatar>
                    <q-icon name="logout"/>
                  </q-item-section>
                  <q-item-section>{{ $t('auth.logout') }}</q-item-section>
                </q-item>
              </q-list>
            </q-menu>
          </q-btn>
        </div>

        <div v-else class="q-gutter-sm">
          <q-btn
            flat
            @click="$router.push('/auth/login')"
            class="text-white btn-modern"
          >
            {{ $t('auth.login') }}
          </q-btn>
          <q-btn
            unelevated
            color="secondary"
            @click="$router.push('/auth/register')"
            class="btn-modern"
          >
            {{ $t('auth.register') }}
          </q-btn>
        </div>
      </q-toolbar>
    </q-header>

    <q-drawer
      v-model="leftDrawerOpen"
      side="right"
      overlay
      bordered
      class="modern-drawer"
    >
      <q-list class="q-pa-md">
        <q-item-label header class="text-primary text-weight-bold q-py-md">
          <q-icon name="dashboard" class="q-mr-sm"/>
          {{ $t('navigation.dashboard') }}
        </q-item-label>

        <q-item clickable v-ripple @click="$router.push('/')" class="modern-nav-item">
          <q-item-section avatar>
            <q-icon name="home" color="primary"/>
          </q-item-section>
          <q-item-section>
            <q-item-label class="text-weight-medium">{{ $t('navigation.home') }}</q-item-label>
          </q-item-section>
        </q-item>

        <q-item clickable v-ripple @click="$router.push('/services')" class="modern-nav-item">
          <q-item-section avatar>
            <q-icon name="medical_services" color="secondary"/>
          </q-item-section>
          <q-item-section>
            <q-item-label class="text-weight-medium">{{ $t('navigation.services') }}</q-item-label>
          </q-item-section>
        </q-item>

        <q-item v-if="authStore.isAuthenticated" clickable v-ripple
                @click="$router.push('/bookings')" class="modern-nav-item">
          <q-item-section avatar>
            <q-icon name="event" color="accent"/>
          </q-item-section>
          <q-item-section>
            <q-item-label class="text-weight-medium">{{ $t('navigation.bookings') }}</q-item-label>
          </q-item-section>
        </q-item>

        <q-separator v-if="authStore.isAdmin" class="q-my-md"/>

        <q-item-label v-if="authStore.isAdmin" header
                      class="text-accent text-weight-bold q-py-md q-mt-lg">
          <q-icon name="admin_panel_settings" class="q-mr-sm"/>
          {{ $t('admin.title') }}
        </q-item-label>

        <q-item v-if="authStore.isAdmin" clickable v-ripple @click="$router.push('/admin')"
                class="modern-nav-item admin-item">
          <q-item-section avatar>
            <q-icon name="dashboard" color="accent"/>
          </q-item-section>
          <q-item-section>
            <q-item-label class="text-weight-medium">{{ $t('navigation.dashboard') }}</q-item-label>
          </q-item-section>
        </q-item>

        <q-item v-if="authStore.isAdmin" clickable v-ripple @click="$router.push('/admin/users')"
                class="modern-nav-item admin-item">
          <q-item-section avatar>
            <q-icon name="people" color="accent"/>
          </q-item-section>
          <q-item-section>
            <q-item-label class="text-weight-medium">{{ $t('admin.users') }}</q-item-label>
          </q-item-section>
        </q-item>

        <q-item v-if="authStore.isAdmin" clickable v-ripple @click="$router.push('/admin/services')"
                class="modern-nav-item admin-item">
          <q-item-section avatar>
            <q-icon name="build" color="accent"/>
          </q-item-section>
          <q-item-section>
            <q-item-label class="text-weight-medium">{{ $t('admin.services') }}</q-item-label>
          </q-item-section>
        </q-item>

        <q-item v-if="authStore.isAdmin" clickable v-ripple @click="$router.push('/admin/bookings')"
                class="modern-nav-item admin-item">
          <q-item-section avatar>
            <q-icon name="assignment" color="accent"/>
          </q-item-section>
          <q-item-section>
            <q-item-label class="text-weight-medium">{{ $t('admin.bookings') }}</q-item-label>
          </q-item-section>
        </q-item>
      </q-list>
    </q-drawer>

    <q-page-container class="main-content-container">
      <div class="content-wrapper">
        <router-view/>
      </div>
    </q-page-container>
  </q-layout>
</template>

<script setup lang="ts">
import {ref, onMounted} from 'vue'
import {useRouter} from 'vue-router'
import {useAuthStore} from '@/stores/auth'
import {Notify} from 'quasar'

const router = useRouter()
const authStore = useAuthStore()

const leftDrawerOpen = ref(false)

const toggleLeftDrawer = () => {
  leftDrawerOpen.value = !leftDrawerOpen.value
}

const logout = async () => {
  authStore.logout()
  Notify.create({
    type: 'positive',
    message: 'با موفقیت خارج شدید',
    position: 'top'
  })
  router.push('/auth/login')
}

onMounted(async () => {
  // Initialize auth state on app start
  await authStore.initialize()
})
</script>

<style scoped lang="scss">
.modern-layout {
  background-color: $grey-1;
}

.main-content-container {
  display: flex;
  justify-content: center;
  align-items: flex-start;
  min-height: 100vh;
  padding: map-get($space-lg, x);
  transition: all 0.3s ease;
}

.content-wrapper {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  transition: all 0.3s ease;
}

// Responsive adjustments for drawer
@media (min-width: 1024px) {
  .q-page-container {
    // When drawer is visible above this breakpoint, content automatically adjusts
    padding-left: 0;
  }
}

.modern-drawer {
  background-color: $grey-1;
  border-right: 1px solid $grey-4;
}

.modern-nav-item {
  border-radius: $generic-border-radius;
  margin: map-get($space-xs, x) 0;
  transition: all 0.3s ease;
}

.modern-nav-item:hover {
  background-color: $grey-3;
  transform: translateX(5px);
}

.admin-item {
  background-color: $orange-2;
  border-left: 3px solid $orange-6;
}

.admin-item:hover {
  background-color: $orange-3;
}

.q-toolbar {
  direction: rtl;
  backdrop-filter: blur(10px);
  color: $dark !important;
}

.q-drawer {
  direction: rtl;
}

.q-item {
  direction: rtl;
  color: $dark;
}

.q-toolbar-title {
  font-family: 'IRANSans', sans-serif;
  letter-spacing: 0.5px;
  color: $dark !important;
}
</style>
