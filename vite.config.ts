import { defineConfig } from 'vite';
export default defineConfig({
  base: '/museum-of-worlds/',
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('/node_modules/three/build/three.core.js')) return 'three-core';
        },
      },
    },
  },
});
