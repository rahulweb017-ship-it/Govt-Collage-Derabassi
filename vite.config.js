import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { cmsApiPlugin } from './server/cmsApiPlugin.js'

export default defineConfig({
  plugins: [react(), cmsApiPlugin()],
  server: {
    port: 3002,
    host: true,
    open: true,
    watch: {
      ignored: [
        '**/gate/**',
        '**/dist/**',
        '**/.git/**',
        '**/server/data/**'
      ]
    }
  },
})
