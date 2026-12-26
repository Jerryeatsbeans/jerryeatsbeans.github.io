import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'
import { resolve } from 'node:path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'serve-page-templates',
      configureServer(server) {
        server.middlewares.use((request, _response, next) => {
          const [path, query] = (request.url ?? '').split('?')
          if (path === '/' || path === '/index.html' || path === '/portfolio.html') {
            request.url = `/pages/${path === '/portfolio.html' ? 'portfolio.html' : 'index.html'}${query ? `?${query}` : ''}`
          }
          next()
        })
      },
    },
  ],
  publicDir: false,
  build: {
    assetsDir: 'site-assets',
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'pages/index.html'),
        portfolio: resolve(import.meta.dirname, 'pages/portfolio.html'),
      },
      output: {
        entryFileNames: 'site-assets/[name].js',
        chunkFileNames: 'site-assets/[name].js',
        assetFileNames: 'site-assets/[name][extname]',
      },
    },
  },
})
