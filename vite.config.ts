import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'
import { defineConfig } from 'vitest/config'
import { cspNonce } from './src/plugins/csp-nonce.ts'
import { uniqueMark } from './src/plugins/unique-mark.ts'

// oxlint-disable-next-line import/no-default-export
export default defineConfig({
  build: {
    reportCompressedSize: false,
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [{ name: 'react-dom', test: /react-dom/ }],
        },
      },
    },
  },
  plugins: [
    react(),
    tailwindcss(),
    uniqueMark(),
    cspNonce(),
    // oxlint-disable-next-line new-cap
    VitePWA({
      // the manifest is public/manifest.webmanifest, linked from index.html
      manifest: false,
      // a new version waits for the user, the toast asks for the reload
      registerType: 'prompt',
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg,woff2}'],
        // the Google fonts are cached while they are used, without them the page falls back to the system fonts
        runtimeCaching: [{ handler: 'StaleWhileRevalidate', options: { cacheName: 'goals-fonts' }, urlPattern: /^https:\/\/fonts\.(?:googleapis|gstatic)\.com\//u }],
      },
    }),
  ],
  // dedicated ports, so apps never collide when running together
  preview: { port: 4103, strictPort: true },
  server: { port: 5103, strictPort: true },
  test: {
    coverage: {
      exclude: ['src/assets/**'],
      provider: 'v8' as const,
      thresholds: {
        100: true,
      },
    },
    environment: 'happy-dom',
    globals: true,
    include: ['src/**/*.test.{ts,tsx}'],
    reporters: ['dot'],
    setupFiles: ['./vitest.setup.ts'],
    silent: true,
  },
})
