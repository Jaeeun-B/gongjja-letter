import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Builds one classic script and one stylesheet with fixed names into the
// site's assets folder, so GitHub Pages serves them with no build step.
export default defineConfig({
  plugins: [react()],
  define: { 'process.env.NODE_ENV': JSON.stringify('production') },
  build: {
    target: 'es2020',
    outDir: '../assets/stage',
    emptyOutDir: true,
    lib: {
      entry: 'src/main.tsx',
      name: 'GongjjaStage',
      formats: ['iife'],
      fileName: () => 'stage.js',
      cssFileName: 'stage',
    },
  },
})
