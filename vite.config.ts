import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { blog } from './blog/plugin.ts'

// https://vite.dev/config/
export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), blog()],
  build: {
    rollupOptions: {
      // blog.html es la plantilla que rellena scripts/prerender.mjs
      input: isSsrBuild ? undefined : ['index.html', 'blog.html'],
    },
  },
  // En el prerender se empaqueta todo: GSAP no se puede importar suelto en Node
  ssr: isSsrBuild ? { noExternal: true } : undefined,
}))
