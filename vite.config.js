import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react()],
  // Сборка для scripts/prerender.mjs (--ssr) — картинки из public туда копировать не нужно
  build: { copyPublicDir: !isSsrBuild },
}))
