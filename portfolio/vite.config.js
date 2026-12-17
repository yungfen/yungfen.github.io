import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/',  // 用戶頁面用根路徑
  build: {
    outDir: 'dist',
    rollupOptions: {
      // Homepage plus the English case-study pages.
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        westernFestivals: resolve(import.meta.dirname, 'case/western-festivals/index.html')
      }
    }
  }
})
