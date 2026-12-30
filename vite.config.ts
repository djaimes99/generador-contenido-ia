// vite.config.ts
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import devServer from '@hono/vite-dev-server'

export default defineConfig(({ mode }) => {
  // Cargar todas las variables de entorno (incluidas las que no tienen prefijo VITE_)
  const env = loadEnv(mode, process.cwd(), '')
  process.env = { ...process.env, ...env } // Inyectar en process.env

  return {
    plugins: [
      react(),
      devServer({
        entry: './api/index.ts',

        // Solo /api/* va a Hono; todo lo demás lo sirve Vite (React)
        exclude: [/^\/(?!api\/).*/],
      }),
    ],
    server: {
      port: 3000,
    },
  }
})