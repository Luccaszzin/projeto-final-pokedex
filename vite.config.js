import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// `VITE_BASE_PATH` permite publicar em subpasta (GitHub Pages) sem mexer no código:
//   VITE_BASE_PATH=/projeto-final-pokedex/ npm run build
export default defineConfig({
  plugins: [react()],
  base: process.env.VITE_BASE_PATH || '/',
})
