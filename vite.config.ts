import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    port: 5175,
    strictPort: true,
  },
  // Playground app output. Package output is `dist/` via tsup (kept separate
  // so npm publish only ships the design-system, not the gallery shell).
  build: {
    outDir: 'dist-app',
  },
})
