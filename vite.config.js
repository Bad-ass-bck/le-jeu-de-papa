import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Pour GitHub Pages : remplace 'aniv-papa' par ton nom de repo GitHub
  // Pour Vercel ou Netlify : supprime la ligne `base` ci-dessous
  base: '/aniv-papa/',
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
})
