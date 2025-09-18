<template>
  <q-page class="services-page">
    <div class="container">
      <div class="page-header">
        <div class="header-content">
          <h1 class="text-h4 text-primary q-mb-sm">{{ $t('services.title') }}</h1>
          <p class="text-subtitle1 text-grey-7">تمام خدمات موجود را مشاهده کنید</p>
        </div>

        <div class="header-actions">
          <q-input
            v-model="searchQuery"
            :placeholder="$t('common.search')"
            outlined
            dense
            class="search-input modern-input"
            clearable
          >
            <template v-slot:prepend>
              <q-icon name="search" color="primary" />
            </template>
          </q-input>

          <q-btn-dropdown
            color="primary"
            outline
            icon="filter_list"
            label="فیلتر"
            class="btn-modern"
          >
            <q-list>
              <q-item clickable @click="filterServices('all')">
                <q-item-section>همه خدمات</q-item-section>
              </q-item>
              <q-item clickable @click="filterServices('active')">
                <q-item-section>فعال</q-item-section>
              </q-item>
              <q-item clickable @click="filterServices('inactive')">
                <q-item-section>غیرفعال</q-item-section>
              </q-item>
            </q-list>
          </q-btn-dropdown>

          <!-- Add New Service Button (Only for Admins) -->
          <q-btn
            color="positive"
            icon="add"
            label="افزودن خدمت جدید"
            unelevated
            class="btn-modern add-service-btn"
            @click="addNewService"
          />
        </div>
      </div>

      <div v-if="servicesStore.loading" class="loading-state">
        <div class="card-grid">
          <div
            v-for="i in 6"
            :key="i"
            class="card-skeleton skeleton-loader modern-card"
          />
        </div>
      </div>

      <EmptyState
        v-else-if="filteredServices.length === 0"
        icon="medical_services"
        :title="searchQuery ? 'نتیجه‌ای یافت نشد' : 'خدماتی موجود نیست'"
        :description="searchQuery ? 'خدماتی با این نام یافت نشد. کلمه کلیدی دیگری امتحان کنید.' : 'هنوز هیچ خدماتی اضافه نشده است.'"
        :action-label="!searchQuery ? 'به صفحه اصلی برو' : undefined"
        @action="$router.push('/')"
      />

      <div v-else class="card-grid">
        <q-card
          v-for="service in filteredServices"
          :key="service.id"
          class="service-card modern-card cursor-pointer smooth-enter"
          @click="viewService(service.id)"
        >
          <q-card-section>
            <div class="service-header">
              <div class="service-info">
                <h3 class="service-title">{{ service.name }}</h3>
                <p class="service-description">
                  {{ service.description || 'توضیحاتی ارائه نشده است' }}
                </p>
              </div>
              <StatusBadge
                :status="service.is_active ? 'active' : 'inactive'"
                size="sm"
              />
            </div>
          </q-card-section>

          <q-card-section class="service-details">
            <div class="service-meta">
              <div class="service-price">
                <q-icon name="payments" class="q-mr-xs" color="green-6" />
                <span class="price-amount">{{ formatPrice(service.price) }}</span>
                <span class="price-currency">تومان</span>
              </div>
              <div class="service-duration">
                <q-icon name="schedule" class="q-mr-xs" color="blue-6" />
                <span>{{ service.duration_minutes }} دقیقه</span>
              </div>
            </div>

            <div class="capacity-info">
              <div class="capacity-label">
                <q-icon name="groups" size="sm" class="q-mr-xs" color="purple-6" />
                <span>ظرفیت: {{ service.max_capacity }} نفر</span>
              </div>
              <q-linear-progress
                :value="Math.min(service.max_capacity / 20, 1)"
                color="primary"
                size="4px"
                rounded
                class="capacity-bar"
              />
            </div>
          </q-card-section>

          <q-card-actions class="service-actions">
            <!-- Admin Edit Button -->
            <q-btn
              v-if="authStore.isAdmin"
              color="orange"
              outline
              class="action-button btn-modern edit-btn"
              icon="edit"
              no-caps
              @click.stop="editService(service.id)"
            >
              ویرایش
            </q-btn>

            <!-- Regular User Actions -->
            <q-btn
              v-if="authStore.isAuthenticated && service.is_active"
              color="primary"
              unelevated
              class="action-button btn-modern"
              icon="event"
              no-caps
              @click.stop="bookService(service.id)"
            >
              {{ $t('bookings.bookService') }}
            </q-btn>
            <q-btn
              v-else-if="!authStore.isAuthenticated"
              color="primary"
              outline
              class="action-button btn-modern"
              icon="login"
              no-caps
              @click.stop="$router.push('/auth/login')"
            >
              {{ $t('auth.login') }}
            </q-btn>
            <q-btn
              v-else
              color="grey-6"
              disable
              class="action-button"
              icon="block"
              no-caps
            >
              غیرفعال
            </q-btn>
          </q-card-actions>
        </q-card>
      </div>
    </div>
  </q-page>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useServicesStore } from '@/stores/services'
import EmptyState from '@/components/EmptyState.vue'
import StatusBadge from '@/components/StatusBadge.vue'

const router = useRouter()
const authStore = useAuthStore()
const servicesStore = useServicesStore()

const searchQuery = ref('')
const statusFilter = ref<'all' | 'active' | 'inactive'>('all')

const filteredServices = computed(() => {
  let services = servicesStore.services

  // Apply status filter
  if (statusFilter.value !== 'all') {
    services = services.filter(service =>
      statusFilter.value === 'active' ? service.is_active : !service.is_active
    )
  }

  // Apply search filter
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    services = services.filter(service =>
      service.name.toLowerCase().includes(query) ||
      (service.description && service.description.toLowerCase().includes(query))
    )
  }

  return services
})

const formatPrice = (price: number): string => {
  return price.toLocaleString('fa-IR')
}

const viewService = (id: number) => {
  router.push(`/services/${id}`)
}

const bookService = (id: number) => {
  router.push(`/services/${id}/book`)
}

const filterServices = (status: 'all' | 'active' | 'inactive') => {
  statusFilter.value = status
}

const addNewService = () => {
  router.push('/admin/services/add')
}

const editService = (id: number) => {
  router.push(`/admin/services/${id}/edit`)
}

onMounted(async () => {
  await servicesStore.fetchServices(false) // Show all services including inactive
})
</script>

<style scoped lang="scss">
.services-page {
  background: $grey-1;
  min-height: calc(100vh - 60px);
  padding: 32px 0;
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom : 24px;;
  gap: 32px;
}

.header-actions {
  display: flex;
  gap: 24px;
  align-items: center;
  flex-wrap: wrap;
}

.add-service-btn {
  min-width: 140px;
  font-weight: 600;
}

.search-input {
  min-width: 300px;
  direction: rtl;
}

.loading-state {
  margin-top: 2rem;
}

.service-card {
  border-radius: $generic-border-radius;
  border: 1px solid $grey-4;
  background: $grey-1;
  transition: all 0.3s ease;
  overflow: hidden;
  height: 100%;
  display: flex;
  flex-direction: column;
}

.service-card:hover {
  transform: translateY(-8px);
  box-shadow: $shadow-8;
  border-color: $primary;
}

.service-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 1rem;
}

.service-info {
  flex: 1;
}

.service-title {
  font-size: 1.25rem;
  font-weight: 600;
  color: $primary;
  margin: 0 0 0.5rem 0;
  line-height: 1.4;
}

.service-description {
  color: $grey-7;
  font-size: 0.9rem;
  line-height: 1.5;
  margin: 0;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.service-details {
  flex: 1;
  padding-top: 1rem;
}

.service-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
}

.service-price {
  display: flex;
  align-items: center;
  font-weight: 600;
}

.price-amount {
  font-size: 1.1rem;
  color: $green-8;
  margin: 0 0.25rem;
}

.price-currency {
  font-size: 0.9rem;
  color: $grey-7;
}

.service-duration {
  display: flex;
  align-items: center;
  color: $grey-6;
  font-size: 0.9rem;
}

.capacity-info {
  margin-top: 1rem;
}

.capacity-label {
  display: flex;
  align-items: center;
  font-size: 0.85rem;
  color: $grey-7;
  margin-bottom: 0.5rem;
}

.capacity-bar {
  border-radius: 2px;
}

.service-actions {
  padding: 1rem;
  border-top: 1px solid $grey-4;
  background: $grey-2;
}

.action-button {
  width: 100%;
  font-weight: 500;
  padding: 0.75rem 1rem;
}

@media (max-width: 768px) {
  .services-page {
    padding: 1rem 0;
  }

  .page-header {
    flex-direction: column;
    align-items: stretch;
    gap: 1rem;
  }

  .header-actions {
    flex-direction: column;
    align-items: stretch;
  }

  .search-input {
    min-width: auto;
  }

  .service-meta {
    flex-direction: column;
    align-items: stretch;
    gap: 0.75rem;
  }

  .service-price,
  .service-duration {
    justify-content: flex-start;
  }
}

@media (max-width: 480px) {
  .service-card {
    margin-bottom: 1rem;
  }

  .service-title {
    font-size: 1.1rem;
  }

  .service-description {
    font-size: 0.85rem;
  }
}
</style>
