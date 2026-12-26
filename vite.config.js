import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Static hosting ready for Vercel, Netlify, and GitHub Pages.
// For GitHub Pages subpath deploys, set VITE_BASE_PATH="/<repo-name>/" before building.
export default defineConfig({
  base: process.env.VITE_BASE_PATH || '/',
  plugins: [react()],
  build: {
    outDir: 'dist',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          motion: ['framer-motion'],
          icons: ['lucide-react'],
        },
      },
    },
  },
});
