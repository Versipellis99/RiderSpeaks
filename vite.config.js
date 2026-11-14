import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // Сайт открывается на своём домене https://riderspeaks.ru/ (корень, поэтому base: '/')
  base: '/',
  plugins: [react()],
})
