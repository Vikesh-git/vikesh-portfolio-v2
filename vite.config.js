import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({

  devtools: {
    apply: 'serve',
  },

  plugins: [react()],

  build: {
    target: 'es2020',
    minify: true,
    cssMinify: true,
    sourcemap: false,
  },

})