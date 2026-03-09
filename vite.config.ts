import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    // Increase chunk size limit to reduce number of chunks
    chunkSizeWarningLimit: 1500,
    rollupOptions: {
      output: {
        // Manual chunk splitting to optimize build
        manualChunks: {
          'three-vendor': ['three', 'three-stdlib'],
          'react-three': ['@react-three/fiber', '@react-three/drei', '@react-three/postprocessing'],
          'physics': ['@react-three/rapier'],
          'gsap-vendor': ['gsap', 'gsap-trial'],
          'react-vendor': ['react', 'react-dom'],
        },
      },
    },
    // Target modern browsers for smaller bundle
    target: 'esnext',
    // Reduce memory usage during build
    minify: 'esbuild',
    sourcemap: false,
  },
  optimizeDeps: {
    // Pre-bundle heavy dependencies
    include: ['three', 'gsap', 'react', 'react-dom'],
  },
});
