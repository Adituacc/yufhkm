import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // 'base' is critical for GitHub Pages. 
  // './' ensures assets are looked for relative to index.html, not at the domain root.
  base: './',
  build: {
    outDir: 'dist',
  },
});