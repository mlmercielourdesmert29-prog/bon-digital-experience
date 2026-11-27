import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'

// Build en un solo index.html (JS, CSS y tipografías incrustados).
// Así la presentación abre con doble clic, sin servidor y sin Internet.
// Las imágenes y el video quedan en dist/images y dist/videos con rutas relativas.
export default defineConfig({
  base: './',
  plugins: [react(), viteSingleFile({ removeViteModuleLoader: true })],
  build: {
    assetsInlineLimit: 100_000_000,
    chunkSizeWarningLimit: 4000,
  },
})
