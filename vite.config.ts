import type { Plugin } from 'vite'
import uji from './tools/simulasi/api/uji.ts'
import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const simulasi: Plugin = {
  name: 'server-simulasi',
  apply: (_, env) => env.mode === 'simulasi',
  configureServer(server) { server.middlewares.use('/api/uji', uji) },
  configurePreviewServer(server) { server.middlewares.use('/api/uji', uji) },
}

export default defineConfig({
  plugins: [react(), tailwindcss(), simulasi],
  test: { environment: 'node' },
})
