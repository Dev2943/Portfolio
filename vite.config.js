import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    target: 'es2020',
    cssCodeSplit: false,
    assetsInlineLimit: 0, // keep fonts as cacheable files
    chunkSizeWarningLimit: 700, // three.js (lazy, desktop-only) is ~610 kB minified
  },
});
