import './assets/main.css'
import './assets/fonts.css'
import './assets/fonts.scss'

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { createI18n } from 'vue-i18n'
import { Quasar, Notify, Dialog, Loading } from 'quasar'

// Import icon libraries
import '@quasar/extras/material-icons/material-icons.css'
import '@quasar/extras/fontawesome-v6/fontawesome-v6.css'

// Import Quasar css
import 'quasar/dist/quasar.css'

import App from './App.vue'
import router from './router'
import { messages } from './i18n'
import { AccessibilityManager } from './utils/accessibility'
import langFa from 'quasar/lang/fa-IR'

// Create i18n instance
const i18n = createI18n({
  locale: 'fa',
  fallbackLocale: 'en',
  messages,
  rtl: true
})

const app = createApp(App)

app.use(createPinia())
app.use(router)
app.use(i18n)
app.use(Quasar, {
  lang: langFa,
  rtl : true,
  plugins: {
    Notify,
    Dialog,
  },
  config: {
    notify: {
      position: 'top',
      progress: true,
      timeout: 3000,
      textColor: 'white',
    },
  },
})

app.mount('#app')

// Initialize accessibility features
const accessibilityManager = AccessibilityManager.getInstance()
accessibilityManager.init()

// Announce page changes
router.afterEach((to) => {
  const title = (to.meta?.title as string) || 'صفحه'
  accessibilityManager.announcePageChange(title)
})
