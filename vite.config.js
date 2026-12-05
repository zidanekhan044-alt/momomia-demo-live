import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // GitHub Pages paths are case-sensitive and match the repository name exactly.
  base: process.env.GITHUB_PAGES === 'true' ? '/Momomia-Demo/' : '/',
})
