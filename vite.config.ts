import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // GitHub Pages serve da /eleva-tu-yoga/, Vercel dalla root del dominio
  base: process.env.VERCEL ? '/' : '/eleva-tu-yoga/',
  plugins: [react()],
})
