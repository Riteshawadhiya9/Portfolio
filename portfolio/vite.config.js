import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath } from 'node:url'
import { assistantApiPlugin } from './server/assistant/vite.mjs'

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [
    react(), tailwindcss(),
    assistantApiPlugin(loadEnv(mode, fileURLToPath(new URL('./server', import.meta.url)), '')),
  ],
}))
