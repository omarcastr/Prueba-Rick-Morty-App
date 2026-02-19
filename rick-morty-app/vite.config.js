import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      // REEMPLAZO TOTAL: Redirigimos las librerías rotas a tu archivo vacío
      '@csstools/css-calc': path.resolve(__dirname, './src/mock-style.js'),
      '@asamuzakjp/css-color': path.resolve(__dirname, './src/mock-style.js'),
    },
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/setupTests.js',
    css: false, // Ignora el CSS por completo
    // Vitest 4 usa pool directamente
    pool: 'vmThreads', 
    browser: {
      enabled: false // Asegúrate de que no esté buscando un navegador
    }
  },
})