import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { copyFileSync, existsSync, readdirSync } from 'node:fs'

// Copies the extra website files (e.g. iron-plus-gym.html) and their
// photos / videos (gym-1.webp, gym-video.mp4 ...) next to the built site.
const copyWebsites = () => ({
  name: 'copy-websites',
  apply: 'build',
  closeBundle() {
    if (!existsSync('dist')) return
    readdirSync('.')
      .filter(
        (f) =>
          (f.endsWith('.html') && f !== 'index.html') ||
          /^gym-.*\.(webp|jpg|jpeg|png|mp4|webm)$/i.test(f),
      )
      .forEach((f) => copyFileSync(f, `dist/${f}`))
  },
})

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss(), copyWebsites()],
  build: { target: 'es2020', chunkSizeWarningLimit: 700 },
})
