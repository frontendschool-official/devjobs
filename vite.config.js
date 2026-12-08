import { defineConfig } from 'vite'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import { resolve } from 'node:path'

// https://vite.dev/config/
export default defineConfig({
  // React Compiler for the app (src/) only — the EP 7 demos compare by hand
  plugins: [react(), process.env.NO_COMPILER ? null : babel({ include: /\/src\/.*\.jsx$/, presets: [reactCompilerPreset()] })],
  test: { setupFiles: ['./src/test-setup.js'] },
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        vanilla: resolve(import.meta.dirname, 'demos/ep01-vanilla/index.html'),
        ep03: resolve(import.meta.dirname, 'demos/ep03/index.html'),
        ep04: resolve(import.meta.dirname, 'demos/ep04/index.html'),
        ep05: resolve(import.meta.dirname, 'demos/ep05/index.html'),
        ep06: resolve(import.meta.dirname, 'demos/ep06/index.html'),
        ep07: resolve(import.meta.dirname, 'demos/ep07/index.html'),
        ep08: resolve(import.meta.dirname, 'demos/ep08/index.html'),
        ep09: resolve(import.meta.dirname, 'demos/ep09/index.html'),
        ep10: resolve(import.meta.dirname, 'demos/ep10/index.html'),
        ep11: resolve(import.meta.dirname, 'demos/ep11/index.html'),
        ep12: resolve(import.meta.dirname, 'demos/ep12/index.html'),
      },
    },
  },
})
