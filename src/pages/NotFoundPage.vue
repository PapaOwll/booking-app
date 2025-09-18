<template>
  <q-page class="flex flex-center bg-grey-2">
    <div class="text-center">
      <q-icon name="error_outline" size="120px" class="text-grey-4 q-mb-lg" />
      <h1 class="text-h2 text-grey-6 q-mb-md">404</h1>
      <p class="text-h6 text-grey-7 q-mb-xl">صفحه مورد نظر یافت نشد</p>
      <q-btn
        color="primary"
        unelevated
        size="lg"
        @click="$router.push('/')"
        icon="home"
        label="بازگشت به خانه"
      />
    </div>
  </q-page>
</template>