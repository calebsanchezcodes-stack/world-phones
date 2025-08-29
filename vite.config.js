import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  root: 'src',        // raíz de Vite
  build: {
    outDir: '../dist', // carpeta dist a nivel raíz
    emptyOutDir: true,
  },
})
