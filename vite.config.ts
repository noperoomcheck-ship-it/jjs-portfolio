import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

/**
 * base: './' + viteSingleFile() allows:
 * 1) Double-clicking dist/index.html directly via file:// without module CORS blocks
 * 2) Direct static deployment to GitHub Pages, Vercel, or Netlify from dist/
 */
export default defineConfig({
  base: './',
  plugins: [react(), viteSingleFile()],
  build: {
    outDir: 'dist',
    assetsInlineLimit: 100000,
  },
});
