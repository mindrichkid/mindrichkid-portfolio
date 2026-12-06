import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { copyFileSync, existsSync, readdirSync } from 'node:fs'

// Copies every extra website file (e.g. iron-plus-gym.html) next to the
// built site, so it can be opened live and shown inside "My Work".
const copyWebsites = () => ({
  name: 'copy-websites',
  apply: 'build',
  closeBundle() {
    if (!existsSync('dist')) return
    readdirSync('.')
      .filter((f) => f.endsWith('.html') && f !== 'index.html')
      .forEach((f) => copyFileSync(f, `dist/${f}`))
  },
})

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss(), copyWebsites()],
  build: { target: 'es2020', chunkSizeWarningLimit: 700 },
})
