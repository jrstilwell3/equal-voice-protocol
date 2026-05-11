import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// For GitHub Pages project sites, set this to '/your-repo-name/'.
// Example: base: '/equal-voice-protocol/'
// For local preview or a username.github.io root site, use '/'.
export default defineConfig({
  plugins: [react()],
  base: '/equal-voice-protocol/',
})
