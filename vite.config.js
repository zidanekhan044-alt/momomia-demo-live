import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
const githubPagesRepository = process.env.GITHUB_REPOSITORY?.split('/')[1]
const githubPagesBase = process.env.GITHUB_PAGES === 'true' && githubPagesRepository
  ? `/${githubPagesRepository}/`
  : '/'

export default defineConfig({
  plugins: [react()],
  // GitHub Pages paths are case-sensitive, so use the repository name verbatim.
  base: githubPagesBase,
})
