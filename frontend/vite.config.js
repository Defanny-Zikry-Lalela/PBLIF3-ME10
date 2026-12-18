import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    
    proxy: {
      '/api': process.env.VITE_BACKEND_URL || 'http://localhost:5000',
    },
    allowedHosts: [
      'chitchat-panama-wharf.ngrok-free.dev',
      // Opsional: izinkan semua subdomain ngrok-free.dev agar tidak perlu ganti tiap restart
      '.ngrok-free.dev'
    ]
  },
})