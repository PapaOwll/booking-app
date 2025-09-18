import {fileURLToPath, URL} from 'node:url'

import {defineConfig} from 'vite'
import vue from '@vitejs/plugin-vue'
import {quasar, transformAssetUrls} from "@quasar/vite-plugin";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue({
      template: {transformAssetUrls}
    }),
    quasar({
      autoImportComponentCase: 'combined',
    }),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    },
  },
  server: {
    port: 3000,
    host: true
  },
  css: {
    preprocessorOptions: {
      sass: {
        // Suppress deprecation warnings from Quasar and third-party libraries
        quietDeps: true,
        silenceDeprecations: ['legacy-js-api', 'import', 'global-builtin', 'color.adjust'],
        logger: {
          warn: () => {
          } // Suppress all Sass warnings
        }
      },
      scss: {
        // Suppress deprecation warnings from Quasar and third-party libraries
        quietDeps: true,
        silenceDeprecations: ['legacy-js-api', 'import', 'global-builtin', 'color.adjust'],
        logger: {
          warn: () => {
          } // Suppress all Sass warnings
        }
      }
    }
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          // Separate vendor chunks for better caching
          vue: ['vue', 'vue-router', 'pinia'],
          quasar: ['quasar', '@quasar/extras'],
          moment: ['moment-jalaali', 'jalali-moment'],
          utils: ['axios']
        }
      }
    },
    // Increase chunk size limit to avoid warnings for our optimized chunks
    chunkSizeWarningLimit: 1000
  }
})
