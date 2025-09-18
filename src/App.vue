<template>
  <div id="q-app">
    <router-view />
  </div>
</template>

<script setup lang="ts">
// App entry point - all layout and routing is handled by vue-router
</script>

<style>
#q-app {
  direction: rtl;
  font-family: 'Vazirmatn', sans-serif;
}

/* Global RTL styles */
.q-layout {
  direction: rtl !important;
}

/* Fix input field directions for English content */
input[dir="ltr"], .q-field[dir="ltr"] input {
  direction: ltr !important;
  text-align: left !important;
}

/* Persian number display */
.persian-number {
  font-feature-settings: "ss01";
}
</style>
