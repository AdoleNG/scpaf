import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { blogFeedPlugin } from './blog-feed.mjs'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), blogFeedPlugin()],
})
