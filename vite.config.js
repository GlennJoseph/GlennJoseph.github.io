import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// User site (username.github.io) is served from the root, so base stays '/'.
export default defineConfig({
  plugins: [vue()],
  base: '/',
})
