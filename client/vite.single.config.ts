import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { viteSingleFile } from 'vite-plugin-singlefile';

// Builds ONE self-contained HTML file into dist-single/ (images are embedded by scripts/embed-assets.mjs)
export default defineConfig({
  plugins: [react(), tailwindcss(), viteSingleFile()],
  publicDir: false,
  build: { outDir: 'dist-single', chunkSizeWarningLimit: 5000 },
});
