import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// The production site runs at the custom-domain root via public/CNAME.
// Set VITE_BASE=/<repository>/ only when deploying to a GitHub Pages project URL.
export default defineConfig({
  base: process.env.VITE_BASE ?? '/',
  plugins: [react()],
})
