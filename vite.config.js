import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom', // <-- Asegúrate de que esta línea exacta esté aquí
    globals: true,
    setupFiles: './src/setupTests.js',
  },
})
