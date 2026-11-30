import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' agar aplikasi berjalan di sub-folder GitHub Pages
export default defineConfig({ plugins: [react()], base: './' })
