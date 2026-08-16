import { defineConfig } from 'vite';

export default defineConfig({
  // Base '/' para deploy en Vercel (dominio propio en raíz).
  base: '/',
  server: {
    open: true,
  },
  build: {
    target: 'es2022',
    outDir: 'dist',
    assetsInlineLimit: 0, // no inlinear assets: control total sobre fuentes/imágenes
  },
});
