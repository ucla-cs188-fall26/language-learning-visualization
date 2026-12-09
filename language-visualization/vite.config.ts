import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  // Reads PORT from .env too, so the proxy follows the API server if its port is changed there.
  const { PORT } = loadEnv(mode, process.cwd(), '')
  return {
    plugins: [react()],
    server: {
      proxy: {
        '/api': `http://127.0.0.1:${PORT || 8787}`,
      },
    },
  }
})
