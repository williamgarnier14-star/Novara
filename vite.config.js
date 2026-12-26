import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'node:path'
import { META, htmlFile } from './src/meta.js'


export default defineConfig({
  plugins: [react()],
  define: {
    __BUILD_DATE__: JSON.stringify(new Date().toISOString()),
  },
  build: {
    rollupOptions: {
      input: Object.fromEntries(
        Object.entries(META).map(([key, m]) => [key, resolve(__dirname, htmlFile(m))]),
      ),
    },
  },
})
