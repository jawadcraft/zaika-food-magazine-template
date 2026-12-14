import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// The local build runs at the domain root. GitHub Pages builds pass
// VITE_BASE=/zaika-food-magazine/ so all assets resolve under the project path.
export default defineConfig({
  base: process.env.VITE_BASE ?? '/',
  plugins: [react()],
})
