import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { MotionConfig } from 'framer-motion'
import App from './App.jsx'
import './index.css'

// Clickjacking guard (static hosting cannot send X-Frame-Options).
if (window.top !== window.self) {
  try {
    window.top.location = window.self.location
  } catch {
    document.documentElement.style.display = 'none'
  }
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <MotionConfig reducedMotion="user">
      <App />
    </MotionConfig>
  </StrictMode>,
)
