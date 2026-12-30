import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { copyFileSync, existsSync, readdirSync } from 'node:fs'

// Copies the extra website files (e.g. iron-plus-gym.html) and their
// photos / videos next to the built site. Media files must start with
// gym-, dental-, salon-, clinic-, coaching- or site- (e.g. dental-hero.jpg).
// Any new website's media should use one of those prefixes.
const copyWebsites = () => ({
  name: 'copy-websites',
  apply: 'build',
  closeBundle() {
    if (!existsSync('dist')) return
    readdirSync('.')
      .filter(
        (f) =>
          (f.endsWith('.html') && f !== 'index.html') ||
          /^(gym|dental|salon|clinic|coaching|site)-.*\.(webp|jpg|jpeg|png|mp4|webm)$/i.test(f) ||
          /^font-(playfair|playfair-italic|manrope)\.woff2$/.test(f),
      )
      .forEach((f) => copyFileSync(f, `dist/${f}`))
  },
})

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss(), copyWebsites()],
  build: { target: 'es2020', chunkSizeWarningLimit: 700 },
})
