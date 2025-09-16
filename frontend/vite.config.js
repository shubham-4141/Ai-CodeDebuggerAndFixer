import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/ai": {
        target: "https://ai-codedebuggerandfixer-backend.onrender.com", // your backend server
        changeOrigin: true,
        secure: false,
      },
    },
  },
})
