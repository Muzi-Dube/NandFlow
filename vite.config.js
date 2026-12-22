import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath } from 'node:url'

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [
    react(), 
    tailwindcss(),
  ],
  build: {
    rollupOptions: {
      input: {
        main: fileURLToPath(new URL('./index.html', import.meta.url)),
        edgeAI: fileURLToPath(new URL('./edge-ai.html', import.meta.url)),
        foundationOverview: fileURLToPath(new URL('./foundation-overview.html', import.meta.url)),
        foundationModule0: fileURLToPath(new URL('./foundation-module-0.html', import.meta.url)),
      },
    },
  },
})
