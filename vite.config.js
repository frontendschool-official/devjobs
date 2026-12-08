import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'node:path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        vanilla: resolve(import.meta.dirname, 'demos/ep01-vanilla/index.html'),
        ep03: resolve(import.meta.dirname, 'demos/ep03/index.html'),
        ep04: resolve(import.meta.dirname, 'demos/ep04/index.html'),
        ep05: resolve(import.meta.dirname, 'demos/ep05/index.html'),
        ep06: resolve(import.meta.dirname, 'demos/ep06/index.html'),
      },
    },
  },
})
