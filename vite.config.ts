import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // This intercepting string must match your Axios baseURL
      '/api': {
        target: 'http://localhost:8080', // Your backend URL
        changeOrigin: true,
        // This line removes the '/api' prefix before sending it to the backend
        // So axios.post('/save-receipt') becomes http://localhost:8080/save-receipt
        rewrite: (path) => path.replace(/^\/api/, ''), 
      },
    },
  },
})
