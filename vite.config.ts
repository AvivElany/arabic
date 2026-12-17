import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import darkTheme from './vite-plugins/postcssDarkTheme'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  css: {
    postcss: {
      // Derives the dark theme from the light CSS (see vite-plugins/postcssDarkTheme.ts)
      plugins: [darkTheme()],
    },
  },
})
