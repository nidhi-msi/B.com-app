import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig(({ command }) => ({
  // Relative base for production builds keeps assets and PDF links working on
  // GitHub Pages project sites (https://<user>.github.io/<repo>/) or any sub-folder.
  base: command === 'build' ? './' : '/',
  plugins: [react()],
  server: {
    port: 3000,
    open: true
  }
}))
