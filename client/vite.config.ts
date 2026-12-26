import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // During development, /api calls go to the Node.js server in ../server
  server: { port: 5173, proxy: { '/api': 'http://localhost:5000' } },
  // only scan the real entry, not the dist-single build output
  optimizeDeps: { entries: ['index.html'] },
  build: { chunkSizeWarningLimit: 1500 },
});
